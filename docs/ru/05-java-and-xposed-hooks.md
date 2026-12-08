# 05. Xposed-хуки и Partial Hooks (правка логики клиента)

Если обычных перехватчиков сообщений и запросов не хватает, вы можете «подключиться» к **любому Java/Kotlin-методу** внутри клиента Telegram/AuuuyGram.

Для этого в SDK есть два инструмента:
1. **Полные Xposed-хуки** (`hook_method`, `hook_all_methods`, `hook_all_constructors`) — перехватывают весь метод целиком: до его выполнения, после или вместо него.
2. **Partial Hooks** (начиная с SDK `1.4.6.4`) — точечные перехватчики внутри метода: можно перехватить только один вызов другой функции, чтение/запись поля, текстовую константу или возвращаемое значение — не ломая весь метод целиком.

---

## 1. Поиск классов, методов и полей (`hook_utils`)

Перед установкой хука нужно получить ссылку на класс, метод или поле:

| Функция | Что делает |
| --- | --- |
| `find_class(class_name)` | Находит Java-класс по полному имени (вложенные классы через `$`, например `"org.telegram.tgnet.TLRPC$User"`). |
| `get_method(clazz, name, *param_types)` | Находит метод (включая `private`) и открывает к нему доступ. Типы параметров можно передавать строками (`"int"`, `"boolean[]"`, `"org.telegram.messenger.MessageObject"`). |
| `get_constructor(clazz, *param_types)` | Находит конструктор класса. |
| `get_field(clazz, field_name)` | Находит поле класса (`Field`). |
| `get_private_field(obj, name)` / `set_private_field(obj, name, val)` | Читает или меняет значение приватного поля у объекта. |
| `get_static_private_field(clazz, name)` / `set_static_private_field(clazz, name, val)` | То же самое для `static`-поля класса. |

---

## 2. Xposed-хуки (`MethodHook` и `MethodReplacement`)

### Быстрый вариант через функции (`before` / `after`)

```python
from base_plugin import BasePlugin
from hook_utils import get_method


class TitleHookPlugin(BasePlugin):
    def on_plugin_load(self):
        method = get_method("org.telegram.messenger.BuildVars", "getAppName")
        if method:
            self._unhook = self.hook_method(method, after=self._after_get_name)

    def _after_get_name(self, param):
        # param.getResult() — то, что вернул оригинальный метод
        # param.setResult(...) — подменить возвращаемое значение
        original = param.getResult()
        if original:
            param.setResult(f"{original} ✨")
```

### Классовый вариант (`MethodHook` / `MethodReplacement`)

- `MethodHook` — даёт `before_hooked_method(self, param)` (до вызова оригинала, можно подменить `param.args[i]` или сразу задать `param.setResult(...)`, чтобы оригинал даже не выполнялся) и `after_hooked_method(self, param)` (после вызова оригинала).
- `MethodReplacement` — полностью заменяет метод через `replace_hooked_method(self, param)`.

### Фильтры `@hook_filters(...)` (ускорение хуков!)

Если метод вызывается сотни раз в секунду (например, при прокрутке списка чатов), **не вызывайте Python на каждый чих**. Повесьте фильтр из `HookFilter` — проверка пройдёт на стороне Java, а Python запустится только при совпадении:

```python
from base_plugin import MethodHook, HookFilter, hook_filters


class FastHook(MethodHook):
    @hook_filters(HookFilter.ArgumentNotNull(0), HookFilter.ResultIsTrue)
    def after_hooked_method(self, param):
        # Сюда попадёт только если 0-й аргумент != null И результат == true
        pass
```

Примеры доступных фильтров:
- `HookFilter.RESULT_IS_NULL`, `RESULT_NOT_NULL`, `RESULT_IS_TRUE`, `RESULT_IS_FALSE`
- `HookFilter.ResultEqual(val)`, `ResultNotEqual(val)`, `ResultIsInstanceOf(clazz)`
- `HookFilter.ArgumentIsNull(idx)`, `ArgumentNotNull(idx)`, `ArgumentIsTrue(idx)`, `ArgumentIsFalse(idx)`
- `HookFilter.ArgumentEqual(idx, val)`, `ArgumentNotEqual(idx, val)`, `ArgumentIsInstanceOf(idx, clazz)`
- `HookFilter.Or(...)`, `HookFilter.Condition(mvel_expr)`

---

## 3. Partial Hooks (точечные перехваты внутри метода)

Partial Hooks позволяют перехватить **конкретную операцию внутри метода**, а не весь метод. Ваша функция получает объект `chain` (`PartialChain`):

- `chain.this_object` — объект, у которого вызывается целевой метод / читается поле;
- `chain.caller` — `this` внешнего метода (где стоит вызов);
- `chain.args` / `chain.arg(index)` — аргументы операции;
- `chain.proceed()` — выполнить оригинальную операцию и получить её результат;
- `chain.proceed(*new_args)` — выполнить операцию с другими аргументами;
- `chain.throw_to_caller(exception)` — пробросить Java-исключение наружу.

### Виды Partial Hooks в `BasePlugin`

1. `self.hook_call_site(in_method, callee, callback, occurrence=-1)` — перехватить вызов `callee` только внутри `in_method`.
2. `self.hook_field_read(in_method, field, callback, occurrence=-1)` — перехватить чтение поля `field` внутри `in_method`.
3. `self.hook_field_write(in_method, field, callback, occurrence=-1)` — перехватить запись в поле `field` внутри `in_method` (если не вызывать `proceed()`, запись будет пропущена).
4. `self.hook_string_constant(in_method, text, callback, occurrence=-1)` — подменить строковый литерал `text` внутри `in_method`.
5. `self.hook_return_value(in_method, callback, occurrence=-1)` — отфильтровать значения из `return` внутри `in_method`.

Параметр `occurrence`: `-1` означает все вхождения в методе, `0`, `1`, `2`... — конкретное вхождение по счёту в байткоде.

### Готовый пример (из SDK `partial_hooks_demo.plugin`)

```python
from base_plugin import BasePlugin
from hook_utils import get_field, get_method

__id__ = "partial_hooks_demo"
__name__ = "Partial Hooks Demo"
__author__ = "exteraGram"
__version__ = "1.0.0"
__sdk_version__ = ">=1.4.6.4"


class PartialHooksDemo(BasePlugin):
    def on_plugin_load(self):
        user = "org.telegram.tgnet.TLRPC$User"
        locale_controller = "org.telegram.messenger.LocaleController"

        # 1. Добавить звёздочку к именам в списке диалогов
        self.hook_call_site(
            get_method("org.telegram.ui.Cells.DialogCell", "buildLayout"),
            get_method("org.telegram.messenger.UserObject", "getUserName", user),
            lambda chain: ("✦ " + res) if (res := chain.proceed()) is not None else None,
        )

        # 2. Заменить букву "K" в коротких числах (10K -> 10к)
        self.hook_string_constant(
            get_method(locale_controller, "formatShortNumber", "int", "int[]"),
            "K",
            lambda chain: "к",
        )
```

> **Важно:** При выгрузке/выключении плагина и Xposed-хуки, и Partial Hooks автоматически снимаются движком (но при желании их можно снять раньше через `self.unhook_method(unhook)` и `self.unhook_partial(handle)`).
