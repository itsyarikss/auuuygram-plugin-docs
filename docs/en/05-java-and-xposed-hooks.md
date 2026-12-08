# 05. Xposed Hooks & Partial Hooks

When message/request hooks are not enough, you can intercept **any Java/Kotlin method** in the client using:
1. **Xposed Hooks** (`hook_method`, `hook_all_methods`, `hook_all_constructors`) — wrap or replace an entire method.
2. **Partial Hooks** (SDK `>= 1.4.6.4`) — intercept a specific instruction inside a method (a call site, field read/write, string literal, or return value) without replacing the whole method.

---

## 1. Reflection & Lookup Helpers (`hook_utils`)

| Function | Purpose |
| --- | --- |
| `find_class(class_name)` | Look up a Java class (nested classes use `$`, e.g. `"org.telegram.tgnet.TLRPC$User"`). |
| `get_method(clazz, name, *param_types)` | Find declared/inherited method and make it accessible. Parameter types accept strings (`"int"`, `"boolean[]"`, `"org.telegram.messenger.MessageObject"`). |
| `get_constructor(clazz, *param_types)` | Find constructor and make it accessible. |
| `get_field(clazz, field_name)` | Find `java.lang.reflect.Field`. |
| `get_private_field(obj, name)` / `set_private_field(obj, name, val)` | Read/write an instance field. |
| `get_static_private_field(clazz, name)` / `set_static_private_field(clazz, name, val)` | Read/write a static field. |

---

## 2. Xposed Hooks (`MethodHook`, `MethodReplacement`, `HookFilter`)

```python
from base_plugin import BasePlugin
from hook_utils import get_method


class TitleHookPlugin(BasePlugin):
    def on_plugin_load(self):
        method = get_method("org.telegram.messenger.BuildVars", "getAppName")
        if method:
            self._unhook = self.hook_method(method, after=self._after_get_name)

    def _after_get_name(self, param):
        original = param.getResult()
        if original:
            param.setResult(f"{original} ✨")
```

For frequent methods, use `@hook_filters(...)` with `HookFilter` (`ArgumentNotNull`, `ResultIsTrue`, `ArgumentEqual`, `Condition`, `Or`, etc.) so filtering happens in Java before Python is invoked:

```python
from base_plugin import MethodHook, HookFilter, hook_filters


class FastHook(MethodHook):
    @hook_filters(HookFilter.ArgumentNotNull(0), HookFilter.ResultIsTrue)
    def after_hooked_method(self, param):
        pass
```

---

## 3. Partial Hooks (SDK `>= 1.4.6.4`)

Each callback receives a `PartialChain` object (`chain`):
- `chain.this_object` — receiver of the intercepted call/field access
- `chain.caller` — `this` of the enclosing method (`None` if static)
- `chain.args` / `chain.arg(index)` — arguments passed to the instruction
- `chain.proceed(*args)` — execute original instruction (optionally with replaced arguments)
- `chain.throw_to_caller(throwable)` — propagate a Java exception

Available helpers on `BasePlugin`:
- `self.hook_call_site(in_method, callee, callback, occurrence=-1, priority=None)`
- `self.hook_field_read(in_method, field, callback, occurrence=-1, priority=None)`
- `self.hook_field_write(in_method, field, callback, occurrence=-1, priority=None)`
- `self.hook_string_constant(in_method, text, callback, occurrence=-1, priority=None)`
- `self.hook_return_value(in_method, callback, occurrence=-1, priority=None)`

All Xposed hooks and Partial Hooks are automatically unhooked when your plugin unloads, or manually via `self.unhook_method(handle)` / `self.unhook_partial(handle)`.
