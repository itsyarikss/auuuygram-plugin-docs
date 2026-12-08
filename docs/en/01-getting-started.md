# 01. Getting Started & `.plugin` Format

**AuuuyGram (Android)** plugins are standard **Python 3.11** scripts running inside the client via embedded Chaquopy. They can:
- intercept and rewrite outgoing messages (chat commands, auto-formatting, macros);
- inject custom menu items into messages, chat action bars, profiles, main menu, and drawer;
- build native Telegram-style settings screens;
- intercept TLRPC requests, server responses, and incoming updates;
- modify client internals with Xposed hooks and Partial Hooks.

> **Platform Note (Android vs Desktop):**  
> Plugin execution works **only on Android** (`full` flavor, SDK `1.4.6.5`, Python `3.11`).  
> Desktop (`AuuuyGram.exe`) **does not execute** Python plugins — it only renders a `.plugin` preview card in chat (showing plugin name, author, version, description, and sticker icon).

---

## Anatomy of a `.plugin` File

A `.plugin` file is a UTF-8 Python module containing two parts:
1. **Top-level metadata variables** (`__id__`, `__name__`, etc.).
2. **A class inheriting from `BasePlugin`**.

### Metadata Reference

| Variable | Required | Description | Example |
| --- | :---: | --- | --- |
| `__id__` | **Yes** | Unique plugin identifier (`^[a-zA-Z][a-zA-Z0-9_-]{1,31}$`). | `"hello_commands"` |
| `__name__` | **Yes** | Display name shown to users. | `"Hello Commands"` |
| `__description__` | No | Plugin description (supports newlines and Markdown links). | `"Adds quick chat commands"` |
| `__author__` | No | Author name or `@username`. | `"@username"` |
| `__version__` | No | Plugin version string (defaults to `"1.0"`). | `"1.0.0"` |
| `__icon__` | No | Telegram sticker icon in `"StickerPackShortName/index"` format (`0`-based index). | `"exteraPlugins/1"` |
| `__app_version__` | No | Client version constraint (with operator: `>=`, `<=`, `==`, `>`, `<`). | `">=13.2.1"` |
| `__min_version__` | No | Minimum version **without `>=`** (parser prepends `>=` automatically; also read by Desktop). | `"13.2.1"` |
| `__sdk_version__` | No | Required Python SDK version (current: `1.4.6.5`). | `">=1.4.6.4"` |
| `__requirements__` | No | Extra PyPI packages installed via `pip`. | `"pytz"` or `["pytz", "httpx"]` |

> **Pre-installed packages (no `pip` install required):**  
> `requests`, `beautifulsoup4`, `lxml`, `pillow`, `PyYAML`, `packaging`, `debugpy`.

---

## Hello World Plugin

Save this as `ping_pong.plugin`:

```python
from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "ping_pong"
__name__ = "Ping Pong"
__description__ = "Replaces .ping with Pong!"
__author__ = "AuuuyAuthor"
__version__ = "1.0.0"
__sdk_version__ = ">=1.4.6.4"


class PingPongPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()
        self.log("Plugin loaded!")

    def on_send_message_hook(self, account: int, params):
        if not isinstance(getattr(params, "message", None), str):
            return HookResult()

        if params.message.strip().lower() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)

        return HookResult()
```

---

## Installing & Testing

1. Send `ping_pong.plugin` to **Saved Messages** (or any chat).
2. Tap the file attachment on Android to open the install bottom sheet.
3. Review the built-in **Plugin Analyzer** security report.
4. Tap **Install** and enable the plugin in the Plugins screen.
5. Type `.ping` in any chat — it will send `Pong!`.

### Developer Tips
- Use `self.log("...")` (or `from android_utils import log`) to inspect debug logs.
- Install `extera-pysdk-stubs` in your local IDE environment for type hints and autocomplete.
- Never block the UI thread or `on_send_message_hook` with network calls or `time.sleep()`. Move heavy work to background queues (`client_utils.run_on_queue`).
