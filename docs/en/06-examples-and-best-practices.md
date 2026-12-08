# 06. Packages (`pip`), Security Analyzer, Safe Mode & Performance

---

## 1. Python Packages (`__requirements__`)

### Bundled in APK (ready to import)
- `requests`
- `beautifulsoup4`
- `lxml`
- `pillow`
- `PyYAML`
- `packaging`
- `debugpy`

Declare additional pure-Python PyPI dependencies via `__requirements__ = ["humanize", "pytz"]` (or `"humanize, pytz"`). Native C/Rust extensions without Android Chaquopy wheels cannot be compiled on-device.

---

## 2. Security Analyzer

Before installing a `.plugin`, the built-in **Plugin Analyzer** scans AST/code patterns for:
- network requests and URLs;
- file-system operations;
- Xposed hooks and Java reflection;
- dynamic execution (`eval`, `exec`, `compile`, `ctypes`);
- sensitive account/message/session access.

Keep plugins readable and unobfuscated — encrypted or `eval`/`exec`-obfuscated payloads trigger critical analyzer warnings.

---

## 3. Safe Mode & Watchdog

- **PluginsWatchdog** monitors plugin execution for hangs/freezes.
- **Safe Mode** (`SafeModeImporter`) automatically disables all plugins if startup crashes occur due to plugins, letting the user safely open Settings and disable the faulty plugin.

---

## 4. Performance & Battery Best Practices

1. **Never perform network or blocking I/O on UI thread or inside draw/send hooks.** Dispatch to `run_on_queue(..., queue_name=EXTERNAL_NETWORK_QUEUE)`.
2. **Avoid unguarded hooks in hot rendering paths** (`DialogCell`, `ChatMessageCell`, `onDraw`). Filter on the Java side via `@hook_filters(...)` and memoize lookups.
3. **Cache `get_method` / `get_field` results once in `on_plugin_load()`.**
4. **Pause background work when `AppEvent.PAUSE` fires** and use `self.stop_event.wait(seconds)` in worker threads.
5. **Avoid retaining long-lived references to `View` / `Activity` / `BaseFragment`.** Fetch the current fragment with `get_last_fragment()` when needed.
