# 02. Lifecycle, Threads & Logging

---

## `BasePlugin` Lifecycle

Every plugin extends `BasePlugin` from `base_plugin`:

```python
from base_plugin import BasePlugin, AppEvent


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        # Called when the plugin is loaded or enabled.
        # Register hooks, menu items, and initial setup here.
        self.log("on_plugin_load")
        self.register_cleanup(self._on_cleanup)

    def on_plugin_unload(self):
        # Called when the plugin is disabled, reloaded, or unloaded.
        # Xposed hooks, Partial Hooks, and menu items are cleaned up automatically,
        # but stop your own threads/sockets here.
        self.log("on_plugin_unload")

    def on_app_event(self, event_type: AppEvent):
        if event_type == AppEvent.START:
            self.log("App started")
        elif event_type == AppEvent.RESUME:
            self.log("App came to foreground")
        elif event_type == AppEvent.PAUSE:
            self.log("App went to background")
        elif event_type == AppEvent.STOP:
            self.log("App stopping")

    def _on_cleanup(self):
        self.log("Cleanup callback executed")
```

### `AppEvent` Values
- `AppEvent.START`
- `AppEvent.RESUME`
- `AppEvent.PAUSE`
- `AppEvent.STOP`

### Stopping Background Loops Safely (`self.stop_event`)
When running a worker loop, check `self.stop_event.wait(seconds)` instead of `time.sleep(seconds)` so the thread exits immediately when the plugin is unloaded:

```python
import threading
from base_plugin import BasePlugin


class WorkerPlugin(BasePlugin):
    def on_plugin_load(self):
        self._thread = threading.Thread(target=self._loop, daemon=True)
        self._thread.start()

    def _loop(self):
        while not self.stop_event.wait(5):
            # Periodic background work
            pass
```

Tasks scheduled via `run_on_ui_thread(...)`, `run_on_queue(...)`, and `send_request(...)` are also automatically bound to the plugin lifecycle and cancelled upon unload.

---

## Threading & Queues (`android_utils` & `client_utils`)

Android separates the **UI Thread** from background **DispatchQueues**:
- UI operations (`View`, `AlertDialogBuilder`, opening fragments) must run on the **UI thread**.
- Blocking I/O, HTTP requests (`requests`), HTML/JSON parsing, and disk writes must run on a **background queue**.

### UI Thread: `run_on_ui_thread`

```python
from android_utils import run_on_ui_thread
from ui.bulletin import BulletinHelper

run_on_ui_thread(lambda: BulletinHelper.show_info("Hello from UI thread!"))
run_on_ui_thread(lambda: BulletinHelper.show_success("Delayed 1.5s"), delay=1500)
```

> `BulletinHelper.show_info / show_success / show_error` already wrap themselves in `run_on_ui_thread`, while `AlertDialogBuilder` and custom Android views require you to call them from the UI thread.

### Background Queues: `run_on_queue`

| Queue Constant | Purpose |
| --- | --- |
| `PLUGINS_QUEUE` | Default queue for plugin background tasks |
| `EXTERNAL_NETWORK_QUEUE` | Queue for HTTP/external network requests |
| `GLOBAL_QUEUE` | General client background queue |
| `STAGE_QUEUE` | Telegram updates/message processing queue |
| `SEARCH_QUEUE` | Search operations |
| `CACHE_CLEAR_QUEUE` | Cache cleanup |

```python
import requests
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from ui.bulletin import BulletinHelper


def fetch_ip():
    def worker():
        try:
            r = requests.get("https://api.ipify.org?format=json", timeout=5)
            ip = r.json().get("ip", "unknown")
            BulletinHelper.show_info(f"IP: {ip}")
        except Exception as e:
            BulletinHelper.show_error(f"Network error: {e}")

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)
```

---

## Logging

- `self.log("message")` — prefixes logs with `[plugin_id]`.
- `self.logger` — structured logger (`info`, `warning`, `error`, `exception`).
- `from android_utils import log` — logs strings or pretty-dumps dicts, lists, and Java objects to Logcat (auto-splitting chunks at 3800 bytes).
