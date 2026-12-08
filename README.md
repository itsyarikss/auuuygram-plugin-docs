# AuuuyGram Plugins Documentation

Полная документация и готовые примеры для разработки плагинов под **AuuuyGram (Android)** на базе встроенного Python SDK `1.4.6.5` (Python 3.11 / Chaquopy).

> **Важно про платформы:**
> Плагины исполняются только на **Android** (в `full`-сборке клиента).  
> ПК-версия (`AuuuyGram.exe`) **не запускает** Python-плагины — при отправке файла `.plugin` в чат компьютерный клиент просто показывает красивую карточку предпросмотра (название, автор, версия, описание, иконка).

---

## Быстрая навигация

### 🌐 HTML-сайт документации (GitHub Pages + офлайн)
- Онлайн: https://itsyarikss.github.io/auuuygram-plugin-docs/
- Локально в браузере: [`index.html`](index.html) — единый сайт с переключением языка **RU / EN**, светлой/тёмной темой, живым поиском и генератором `.plugin`-шаблонов.

### 🇷🇺 Документация на русском (`docs/ru/`)
1. [01. Быстрый старт и устройство `.plugin`](docs/ru/01-getting-started.md)
2. [02. Жизненный цикл, потоки и логи](docs/ru/02-lifecycle-and-events.md)
3. [03. Перехват сообщений, запросов и обновлений Telegram](docs/ru/03-telegram-hooks.md)
4. [04. Экран настроек, пункты меню, уведомления и диалоги](docs/ru/04-settings-and-ui.md)
5. [05. Xposed-хуки и Partial Hooks (правка логики клиента)](docs/ru/05-java-and-xposed-hooks.md)
6. [06. Примеры, библиотеки (`pip`), безопасность и оптимизация](docs/ru/06-examples-and-best-practices.md)

### 🇬🇧 English Documentation (`docs/en/`)
1. [01. Getting Started & `.plugin` Format](docs/en/01-getting-started.md)
2. [02. Lifecycle, Threads & Logging](docs/en/02-lifecycle-and-events.md)
3. [03. Telegram Hooks (Messages, Requests & Updates)](docs/en/03-telegram-hooks.md)
4. [04. Settings UI, Menu Items, Bulletins & Dialogs](docs/en/04-settings-and-ui.md)
5. [05. Xposed Hooks & Partial Hooks](docs/en/05-java-and-xposed-hooks.md)
6. [06. Recipes, Packages (`pip`), Security & Performance](docs/en/06-examples-and-best-practices.md)

### 🧩 Готовые плагины-примеры (`examples/`)
- [`examples/hello_commands.plugin`](examples/hello_commands.plugin) — команды `.shrug`, `.time` и свой префикс через `on_send_message_hook` + настройки.
- [`examples/message_tools.plugin`](examples/message_tools.plugin) — кнопка в меню сообщения (`MESSAGE_CONTEXT_MENU`), копирование ID и `BulletinHelper`.
- [`examples/settings_showcase.plugin`](examples/settings_showcase.plugin) — демонстрация всех элементов `ui.settings` (`Header`, `Switch`, `Selector`, `Input`, `EditText`, `Text`, `Divider`, подэкраны).

---

## Минимальный шаблон плагина

```python
from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "my_first_plugin"
__name__ = "My First Plugin"
__description__ = "Заменяет .ping на Pong!"
__author__ = "YourName"
__version__ = "1.0.0"
__sdk_version__ = ">=1.4.6.4"


class MyFirstPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        if not isinstance(getattr(params, "message", None), str):
            return HookResult()

        if params.message.strip() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)

        return HookResult()
```
