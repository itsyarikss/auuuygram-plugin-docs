# 04. Settings UI, Menu Items, Bulletins & Dialogs

---

## 1. Plugin Settings Screen (`create_settings`)

Override `create_settings(self)` and return a list of widgets from `ui.settings`:

```python
from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper


class MySettingsPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header(text="General"),
            Switch(
                key="enabled_commands",
                text="Enable commands",
                default=True,
                subtext="Process command prefixes in chats",
                icon="msg_settings",
                on_change=lambda v: BulletinHelper.show_info("ON" if v else "OFF"),
            ),
            Input(
                key="prefix",
                text="Command prefix",
                default=".",
                subtext="Character before commands (e.g. . or !)",
            ),
            Selector(
                key="mode",
                text="Mode",
                default=0,
                items=["Silent", "Toast", "Verbose"],
            ),
            Divider(text="Settings are persisted automatically."),
            Header(text="Advanced"),
            EditText(
                key="template",
                hint="Enter reply template...",
                default="Hello!",
                multiline=True,
                max_length=500,
            ),
            Text(
                text="Open sub-page",
                subtext="Nested settings screen",
                create_sub_fragment=lambda: [
                    Header(text="Sub-page"),
                    Switch(key="debug_mode", text="Debug mode", default=False),
                ],
            ),
            Text(
                text="Reset settings",
                red=True,
                icon="msg_delete",
                on_click=self._reset_settings,
            ),
        ]

    def _reset_settings(self, view):
        self.set_setting("prefix", ".", reload_settings=True)
        BulletinHelper.show_success("Settings reset")
```

### `ui.settings` Widget Reference

| Widget | Key Arguments | Purpose |
| --- | --- | --- |
| `Header(text)` | `text` | Section header |
| `Switch(key, text, default, ...)` | `subtext`, `icon`, `on_change(bool)`, `on_long_click(view)`, `link_alias` | Toggle switch |
| `Selector(key, text, default, items, ...)` | `items: List[str]`, `icon`, `on_change(index)`, `link_alias` | Single-choice picker (`0`-based index) |
| `Input(key, text, default="", ...)` | `subtext`, `icon`, `on_change(str)`, `link_alias` | Clickable row opening an input prompt |
| `EditText(key, hint, default="", ...)` | `multiline`, `max_length`, `mask`, `on_change(str)` | Inline editable text box |
| `Text(text, ...)` | `subtext`, `icon`, `accent`, `red`, `on_click(view)`, `create_sub_fragment()`, `on_long_click(view)` | Action row or nested settings screen |
| `Divider(text=None)` | `text` | Section divider or footer hint |
| `Custom(...)` | `item`, `view`, `factory`, `factory_args` | Custom Android `View` / `UItem` |

### Reading & Writing Settings
- `self.get_setting(key, default=None)`
- `self.set_setting(key, value, reload_settings=False)`
- `self.export_settings() -> dict`
- `self.import_settings(settings_dict, reload_settings=True)`

---

## 2. Menu Items (`add_menu_item` & `MenuItemType`)

| `MenuItemType` | Location |
| --- | --- |
| `MenuItemType.MESSAGE_CONTEXT_MENU` | Message context popup menu |
| `MenuItemType.CHAT_ACTION_MENU` | Chat top-right "⋮" action menu |
| `MenuItemType.PROFILE_ACTION_MENU` | Profile top-right "⋮" action menu |
| `MenuItemType.MAIN_MENU` | Main chat list "⋮" menu |
| `MenuItemType.DRAWER_MENU` | Navigation drawer |

### Context Dictionary Passed to `on_click(context)`
Depending on the screen: `account`, `fragment`, `context` (Android `Context`), `dialog_id`, `message` (`MessageObject`), `groupedMessages`, `user`, `userId`, `userFull`, `chat`, `chatId`, `chatFull`, `botInfo`, `encryptedChat`.

```python
from base_plugin import BasePlugin, MenuItemData, MenuItemType
from android_utils import copy_to_clipboard
from ui.bulletin import BulletinHelper


class MessageIdPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(
            MenuItemData(
                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
                text="Copy Message ID",
                icon="msg_copy",
                on_click=self._copy_id,
            )
        )

    def _copy_id(self, context: dict):
        msg = context.get("message")
        if msg is None:
            BulletinHelper.show_error("No message selected")
            return
        copy_to_clipboard(str(msg.getId()))
```

---

## 3. Bulletins (`BulletinHelper`) & Dialogs (`AlertDialogBuilder`)

### `ui.bulletin.BulletinHelper`
- `BulletinHelper.show_info(message)`
- `BulletinHelper.show_success(message)`
- `BulletinHelper.show_error(message)`
- `BulletinHelper.show_copied_to_clipboard()`
- `BulletinHelper.show_with_button(text, icon_res_id, button_text, on_click, duration=DURATION_PROLONG)`

### `ui.alert.AlertDialogBuilder`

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
        builder.set_title("Confirm")
        builder.set_message("Clear plugin cache?")
        builder.set_positive_button("Clear", lambda dlg, which: dlg.dismiss())
        builder.set_negative_button("Cancel", lambda dlg, which: dlg.dismiss())
        builder.make_button_red(AlertDialogBuilder.BUTTON_POSITIVE)
        builder.show()

    run_on_ui_thread(_build)
```
