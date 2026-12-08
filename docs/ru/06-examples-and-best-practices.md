# 06. Практические советы, пакеты `pip`, безопасность и батарея

---

## 1. Библиотеки Python (`__requirements__`)

### Что уже есть в APK «из коробки»
Эти библиотеки не нужно указывать в `__requirements__` — они уже вшиты в клиент:
- `requests` — HTTP-запросы;
- `beautifulsoup4` и `lxml` — парсинг HTML/XML;
- `pillow` — обработка картинок (`PIL`);
- `PyYAML` — работа с YAML;
- `packaging` — сравнение версий;
- `debugpy` — удалённая отладка.

### Установка сторонних пакетов
Если нужна другая чистая Python-библиотека с PyPI, укажите её вверху файла:
```python
__requirements__ = ["humanize", "pytz"]
```
или строкой через запятую:
```python
__requirements__ = "humanize, pytz"
```
При установке плагина встроенный менеджер `pip` сам докачает нужные пакеты.  
*(Пакеты, требующие компиляции тяжёлого C/Rust кода под ARM, без готовых колёс под Android Chaquopy установиться не смогут.)*

---

## 2. Анализатор безопасности

Перед тем как пользователь установит `.plugin`-файл, встроенный **Plugin Analyzer** проверяет исходный код плагина и показывает пользователю список найденных возможностей:
- работа с сетью и внешними URL;
- доступ к файлам;
- Xposed / рефлексия;
- выполнение динамического кода (`eval`, `exec`, `compile`, `ctypes`);
- работа с аккаунтом / сессией / сообщениями.

**Совет авторам:**
- Не обфусцируйте код (никаких зашифрованных `base64` строк с `exec(...)`) — анализатор сразу пометит такой плагин красным предупреждением, и люди не будут ему доверять.
- Пишите чистый, читаемый код и честно объясняйте в `__description__`, зачем плагину сеть или хуки.

---

## 3. Безопасный режим и Watchdog

В клиенте работает защита от «убитых» или зависших плагинов:
- **PluginsWatchdog** отслеживает зависания при выполнении кода плагинов (если плагин застрял или положил поток).
- Если приложение упало во время старта или из-за плагинов, автоматически включается **Безопасный режим (Safe Mode)**: все плагины временно блокируются (`SafeModeImporter`), чтобы пользователь смог зайти в настройки и отключить проблемный плагин.

---

## 4. Как не тормозить телефон и не сажать батарею

Телефон быстро греется и разряжается, если плагин делает лишнюю работу в горячих местах интерфейса.

1. **Не ходите в сеть и не делайте тяжёлую работу в UI-потоке и хуках отрисовки.**  
   Никогда не делайте `requests.get(...)` внутри `onDraw`, `buildLayout`, `bindView` или `on_send_message_hook` — выносите в `run_on_queue(..., queue_name=EXTERNAL_NETWORK_QUEUE)`.
2. **Осторожнее с хуками на `DialogCell` / `ChatMessageCell` / `Canvas`.**  
   Эти методы вызываются десятки и сотни раз в секунду при прокрутке. Используйте `@hook_filters(...)` и кэшируйте результаты в словаре.
3. **Кэшируйте `get_method` / `get_field` один раз в `on_plugin_load`.**  
   Не ищите Java-классы и методы по строкам на каждом вызове хука.
4. **Останавливайте таймеры и потоки в фоне.**  
   Проверяйте `self.stop_event.wait(...)` и используйте `on_app_event(AppEvent.PAUSE / RESUME)`, чтобы не крутить циклы, когда приложение свёрнуто.
5. **Очищайте ссылки на `View` и `Activity`.**  
   Не храните долгоживущие глобальные ссылки на `Context`, `BaseFragment` или `View` — получайте актуальный экран через `get_last_fragment()`.

---

## 5. Мини-шпаргалка: с чего начать новый плагин

```python
from base_plugin import BasePlugin, HookResult, HookStrategy, MenuItemData, MenuItemType
from ui.settings import Header, Switch, Input
from ui.bulletin import BulletinHelper
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from android_utils import copy_to_clipboard

__id__ = "template_plugin"
__name__ = "Template Plugin"
__description__ = "Базовая заготовка нового плагина"
__author__ = "YourName"
__version__ = "1.0.0"
__sdk_version__ = ">=1.4.6.4"


class TemplatePlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()
        self.add_menu_item(
            MenuItemData(
                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
                text="Моё действие",
                icon="msg_info",
                on_click=self._on_menu_click,
            )
        )

    def create_settings(self):
        return [
            Header(text="Настройки"),
            Switch(key="active", text="Включить плагин", default=True),
            Input(key="prefix", text="Префикс", default="."),
        ]

    def on_send_message_hook(self, account: int, params):
        if not self.get_setting("active", True):
            return HookResult()
        # Ваша логика команд...
        return HookResult()

    def _on_menu_click(self, context: dict):
        msg = context.get("message")
        if msg:
            copy_to_clipboard(str(msg.getId()))
        else:
            BulletinHelper.show_info("Нет выбранного сообщения")
```
