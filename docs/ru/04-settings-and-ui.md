# 04. Экран настроек, пункты меню, уведомления и диалоги

Плагинам не нужно верстать экраны с нуля на XML или Jetpack Compose — SDK предоставляет готовый конструктор настроек `ui.settings`, пункты меню в разных частях клиента и красивые нативные уведомления `BulletinHelper` и `AlertDialogBuilder`.

---

## 1. Экран настроек плагина (`create_settings`)

Чтобы у вашего плагина появилась кнопка настроек прямо в списке плагинов, переопределите метод `create_settings(self)` и верните список элементов из `ui.settings`:

```python
from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper


class MySettingsPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header(text="Основные настройки"),
            Switch(
                key="enabled_commands",
                text="Включить команды",
                default=True,
                subtext="Обрабатывать команды с префиксом в чатах",
                icon="msg_settings",
                on_change=lambda new_val: BulletinHelper.show_info(
                    "Включено" if new_val else "Выключено"
                ),
            ),
            Input(
                key="prefix",
                text="Префикс команд",
                default=".",
                subtext="Символ перед командой (например . или !)",
            ),
            Selector(
                key="mode",
                text="Режим работы",
                default=0,
                items=["Тихий", "С уведомлением", "Подробный"],
            ),
            Divider(text="Подсказка: значения сохраняются автоматически."),
            Header(text="Дополнительно"),
            EditText(
                key="template",
                hint="Введите шаблон текста...",
                default="Привет!",
                multiline=True,
                max_length=500,
            ),
            Text(
                text="Открыть подменю",
                subtext="Дополнительная страница настроек",
                create_sub_fragment=lambda: [
                    Header(text="Вложенный экран"),
                    Switch(key="debug_mode", text="Режим отладки", default=False),
                ],
            ),
            Text(
                text="Сбросить настройки",
                red=True,
                icon="msg_delete",
                on_click=self._reset_settings,
            ),
        ]

    def _reset_settings(self, view):
        self.set_setting("prefix", ".", reload_settings=True)
        BulletinHelper.show_success("Настройки сброшены")
```

### Все виджеты `ui.settings`

| Класс | Основные параметры | Что рисует |
| --- | --- | --- |
| `Header(text)` | `text` | Заголовок секции |
| `Switch(key, text, default, ...)` | `subtext`, `icon`, `on_change(bool)`, `on_long_click(view)`, `link_alias` | Переключатель |
| `Selector(key, text, default, items, ...)` | `items: List[str]`, `icon`, `on_change(index)`, `link_alias` | Выбор одного пункта по индексу (`0, 1, 2...`) |
| `Input(key, text, default="", ...)` | `subtext`, `icon`, `on_change(str)`, `link_alias` | Нажимаемая строка с диалогом ввода значения |
| `EditText(key, hint, default="", ...)` | `multiline`, `max_length`, `mask`, `on_change(str)` | Встроенное текстовое поле прямо в списке |
| `Text(text, ...)` | `subtext`, `icon`, `accent`, `red`, `on_click(view)`, `create_sub_fragment()`, `on_long_click(view)` | Кнопка-строка или переход во вложенный экран |
| `Divider(text=None)` | `text` | Разделитель или пояснительный текст под блоком |
| `Custom(...)` | `item`, `view`, `factory`, `factory_args` | Произвольный Android `View` / `UItem` для продвинутых задач |

### Чтение и запись настроек в коде

- `self.get_setting("prefix", ".")` — прочитать значение (если ещё не сохранено, вернёт значение по умолчанию).
- `self.set_setting("prefix", "!", reload_settings=True)` — записать значение; `reload_settings=True` сразу обновит открытый экран настроек.
- `self.export_settings()` — вернуть словарь со всеми настройками плагина.
- `self.import_settings(data, reload_settings=True)` — загрузить настройки из словаря.

---

## 2. Пункты меню (`add_menu_item` и `MenuItemType`)

Плагин может добавить свой пункт в меню Telegram — для этого используется `MenuItemData` и `self.add_menu_item(...)`.

### Доступные места (`MenuItemType`)

| Значение | Где появляется пункт |
| --- | --- |
| `MenuItemType.MESSAGE_CONTEXT_MENU` | Меню при нажатии на сообщение в чате |
| `MenuItemType.CHAT_ACTION_MENU` | Меню «⋮» в правом верхнем углу открытого чата |
| `MenuItemType.PROFILE_ACTION_MENU` | Меню «⋮» на экране профиля пользователя/чата |
| `MenuItemType.MAIN_MENU` | Меню «⋮» на главном экране со списком чатов |
| `MenuItemType.DRAWER_MENU` | Боковое меню (шторка слева) |

### Что лежит в словаре `context`, который получает `on_click(context)`

Набор ключей зависит от экрана, с которого открыли меню:

- `account` (`int`) — индекс текущего аккаунта;
- `fragment` — текущий открытый экран (`BaseFragment`);
- `context` — Android `Context`;
- `dialog_id` (`int`) — ID диалога (если открыто из чата или профиля);
- `message` (`MessageObject`) — выбранное сообщение (в `MESSAGE_CONTEXT_MENU`);
- `groupedMessages` — альбом сообщений, если выбрана группа медиа;
- `user`, `userId`, `userFull` — объект пользователя (в профиле или личке);
- `chat`, `chatId`, `chatFull` — объект группы/канала;
- `botInfo` — информация о боте (если применимо).

### Пример: кнопка в меню сообщения

```python
from base_plugin import BasePlugin, MenuItemData, MenuItemType
from android_utils import copy_to_clipboard
from ui.bulletin import BulletinHelper


class MessageIdPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(
            MenuItemData(
                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
                text="Скопировать ID сообщения",
                icon="msg_copy",
                # condition — необязательное условие показа пункта (строка MVEL, напр. "message != null")
                on_click=self._copy_id,
            )
        )

    def _copy_id(self, context: dict):
        msg = context.get("message")
        if msg is None:
            BulletinHelper.show_error("Сообщение не найдено")
            return
        copy_to_clipboard(str(msg.getId()))
```

---

## 3. Уведомления (`BulletinHelper`) и окна (`AlertDialogBuilder`)

### Быстрые плашки внизу экрана (`ui.bulletin`)

```python
from ui.bulletin import BulletinHelper

BulletinHelper.show_info("Информационное сообщение")
BulletinHelper.show_success("Операция выполнена!")
BulletinHelper.show_error("Произошла ошибка")
BulletinHelper.show_copied_to_clipboard()
```

Есть также варианты с кнопкой действия:
```python
from org.telegram.messenger import R

BulletinHelper.show_with_button(
    text="Черновик сохранён",
    icon_res_id=R.raw.info,
    button_text="Открыть",
    on_click=lambda: BulletinHelper.show_info("Нажали кнопку!"),
)
```

### Диалоговые окна (`ui.alert`)

```python
from ui.alert import AlertDialogBuilder
from client_utils import get_last_fragment
from android_utils import run_on_ui_thread


def show_confirm_dialog():
    def _build():
        fragment = get_last_fragment()
        if not fragment or not fragment.getParentActivity():
            return

        builder = AlertDialogBuilder(fragment.getParentActivity())
        builder.set_title("Подтверждение")
        builder.set_message("Точно очистить локальный кэш плагина?")
        builder.set_positive_button("Удалить", lambda dlg, which: dlg.dismiss())
        builder.set_negative_button("Отмена", lambda dlg, which: dlg.dismiss())
        builder.make_button_red(AlertDialogBuilder.BUTTON_POSITIVE)
        builder.show()

    run_on_ui_thread(_build)
```

Поддерживаются и списки выбора (`builder.set_items(["Пункт 1", "Пункт 2"], listener)`), и индикаторы загрузки (`AlertDialogBuilder.ALERT_TYPE_LOADING` / `ALERT_TYPE_SPINNER`).
