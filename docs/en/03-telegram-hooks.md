# 03. Telegram Hooks (Messages, Requests & Updates)

The SDK exposes three levels of Telegram hooks:
1. **Outgoing messages** (`on_send_message_hook`) before dispatch.
2. **TLRPC requests** (`pre_request_hook` / `post_request_hook`).
3. **Incoming updates** (`on_update_hook` / `on_updates_hook`).

---

## `HookStrategy` and `HookResult`

Every Telegram hook returns a `HookResult`:

```python
from base_plugin import HookResult, HookStrategy
```

| Strategy | Behavior |
| --- | --- |
| `HookStrategy.DEFAULT` | Pass through unchanged. |
| `HookStrategy.MODIFY` | Apply modified `params` / `request` / `response` / `error` / `update` / `updates` and continue to the next plugin. |
| `HookStrategy.MODIFY_FINAL` | Apply changes and **stop** remaining plugins from processing this event. |
| `HookStrategy.CANCEL` | Cancel the action completely (block message send, request dispatch, or update handling). |

---

## 1. Outgoing Message Hook

Register in `on_plugin_load()` via `self.add_on_send_message_hook(priority=0)`. Higher `priority` executes earlier.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class ShrugPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if not isinstance(text, str):
            return HookResult()

        if text.strip() == ".shrug":
            params.message = r"¯\_(ツ)_/¯"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)

        if text.strip() == ".cancel":
            return HookResult(strategy=HookStrategy.CANCEL)

        return HookResult()
```

### Common `SendMessageParams` Fields
- `params.peer` (`int` / `long`) — dialog ID
- `params.message` (`str`) — plain text message
- `params.caption` (`str`) — media caption
- `params.entities` (`ArrayList`) — `TLRPC.MessageEntity` list
- `params.replyToMsg` — replied `MessageObject`
- `params.notify` (`bool`) — notification sound flag
- `params.scheduleDate` (`int`) — scheduled Unix timestamp (`0` = immediate)

### Rich Formatting with `parse_markdown`

```python
from java.util import ArrayList
from markdown_utils import parse_markdown

parsed = parse_markdown("**Bold**, `code`, and [link](https://telegram.org)")
params.message = parsed.text
params.entities = ArrayList()
for ent in parsed.entities:
    params.entities.add(ent.to_tlrpc_object())
```

---

## 2. TLRPC Request & Update Hooks

Register via `self.add_hook(name, match_substring=False, priority=0)`:
- `match_substring=False` matches exact class names such as `"TL_messages_sendMessage"` or `"TL_updateUserStatus"`.
- `match_substring=True` matches any request/update name containing `name`.

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class TypingBlockerExample(BasePlugin):
    def on_plugin_load(self):
        self.add_hook("TL_messages_setTyping")
        self.add_hook("TL_updateUserStatus")

    def pre_request_hook(self, request_name: str, account: int, request):
        if request_name == "TL_messages_setTyping":
            return HookResult(strategy=HookStrategy.CANCEL)
        return HookResult()

    def post_request_hook(self, request_name: str, account: int, response, error):
        return HookResult()

    def on_update_hook(self, update_name: str, account: int, update):
        return HookResult()

    def on_updates_hook(self, container_name: str, account: int, updates):
        return HookResult()
```

---

## 3. Sending Messages & Raw Requests (`client_utils`)

### `send_message`

```python
from client_utils import send_message

send_message(
    {
        "peer": dialog_id,
        "message": "**Auto-reply** sent!",
    },
    parse_mode="markdown",
)
```

### `send_request`

```python
from org.telegram.tgnet import TLRPC
from client_utils import send_request
from ui.bulletin import BulletinHelper


def fetch_self_full(account=None):
    req = TLRPC.TL_users_getFullUser()
    req.id = TLRPC.TL_inputUserSelf()

    def on_done(response, error):
        if error:
            BulletinHelper.show_error(f"Error {error.code}: {error.text}")
            return
        BulletinHelper.show_success("Loaded self profile")

    send_request(req, on_done, account=account)
```

---

## 4. Multi-Account Awareness

Hook callbacks pass `account: int` and automatically bind the SDK's `account_scope`. When calling helpers inside a hook or background callback, pass `account=account` explicitly or use `self.client(account)`.
