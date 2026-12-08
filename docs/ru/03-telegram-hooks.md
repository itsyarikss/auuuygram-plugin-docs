# 03. Перехват сообщений, запросов и обновлений Telegram

SDK позволяет перехватывать события Telegram на трёх уровнях:
1. **Исходящие сообщения** (до их отправки в сеть) — самый популярный способ для чат-команд.
2. **TLRPC-запросы** (до отправки на сервер и после получения ответа).
3. **Входящие обновления** (`Update` / `Updates`) от серверов Telegram.

---

## Стратегии обработки (`HookStrategy` и `HookResult`)

Любой Telegram-хук должен вернуть объект `HookResult`:

```python
from base_plugin import HookResult, HookStrategy
```

| Стратегия | Что делает |
| --- | --- |
| `HookStrategy.DEFAULT` | Ничего не меняет. Событие идёт дальше как обычно. |
| `HookStrategy.MODIFY` | Применяет ваши изменения (в `params`, `request`, `response`, `update` или `updates`) и передаёт следующим плагинам в цепочке. |
| `HookStrategy.MODIFY_FINAL` | Применяет ваши изменения и **останавливает** остальные плагины (для этого же события они больше не сработают). |
| `HookStrategy.CANCEL` | Полностью отменяет действие (сообщение не отправится, запрос не уйдёт, обновление проигнорируется). |

---

## 1. Перехват исходящих сообщений

Подключается в `on_plugin_load()` через `self.add_on_send_message_hook(priority=0)`.  
Чем больше `priority`, тем раньше плагин получит сообщение.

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

        if text.strip() == ".block":
            # Сообщение вообще не отправится
            return HookResult(strategy=HookStrategy.CANCEL)

        return HookResult()
```

### Основные поля `params` (`SendMessagesHelper.SendMessageParams`)
- `params.peer` (`int` / `long`) — ID диалога (положительный для пользователя, отрицательный для групп/каналов);
- `params.message` (`str`) — текст обычного сообщения;
- `params.caption` (`str`) — подпись к медиафайлу (фото, видео, документ);
- `params.entities` (`ArrayList`) — форматирование текста (жирный, ссылки и т.д.);
- `params.replyToMsg` — сообщение, на которое идёт ответ;
- `params.notify` (`bool`) — со звуком или без;
- `params.scheduleDate` (`int`) — время отложенной отправки (0 — отправить сразу).

### Форматирование текста через `parse_markdown`

Если команда должна отправить/подставить **жирный текст, код или ссылку**, используйте `parse_markdown` из `markdown_utils`:

```python
from java.util import ArrayList
from markdown_utils import parse_markdown

parsed = parse_markdown("**Привет**, это `код` и [ссылка](https://telegram.org)")
params.message = parsed.text
params.entities = ArrayList()
for ent in parsed.entities:
    params.entities.add(ent.to_tlrpc_object())
```

---

## 2. Перехват запросов к серверу и входящих обновлений

Для таких событий используется `self.add_hook(name, match_substring=False, priority=0)`:
- Если `match_substring=False` (по умолчанию) — срабатывает на точное имя класса, например `"TL_messages_sendMessage"` или `"TL_updateNewMessage"`.
- Если `match_substring=True` — срабатывает на все события, чьё имя содержит указанную строку (например, `"updateUserStatus"` или `"TL_messages_"`).

### Доступные методы-обработчики в `BasePlugin`:

```python
from base_plugin import BasePlugin, HookResult, HookStrategy


class NetworkSpyExample(BasePlugin):
    def on_plugin_load(self):
        # Точное имя запроса
        self.add_hook("TL_messages_setTyping")
        # Все обновления про статусы пользователей
        self.add_hook("TL_updateUserStatus")

    def pre_request_hook(self, request_name: str, account: int, request):
        # Можно отменить отправку "печатает..." прямо на уровне запроса
        if request_name == "TL_messages_setTyping":
            return HookResult(strategy=HookStrategy.CANCEL)
        return HookResult()

    def post_request_hook(self, request_name: str, account: int, response, error):
        # Вызывается, когда сервер уже прислал ответ или ошибку
        return HookResult()

    def on_update_hook(self, update_name: str, account: int, update):
        # Одиночное обновление TLRPC.Update
        return HookResult()

    def on_updates_hook(self, container_name: str, account: int, updates):
        # Контейнер обновлений TLRPC.Updates (например, TL_updates / TL_updateShortMessage)
        return HookResult()
```

---

## 3. Отправка своих сообщений и запросов (`client_utils`)

### Отправка сообщения из кода (`send_message`)

```python
from client_utils import send_message

# Можно передать словарь параметров и parse_mode="markdown" или "html"
send_message(
    {
        "peer": dialog_id,
        "message": "**Авто-ответ** сработал!",
    },
    parse_mode="markdown",
)
```

### Отправка сырого запроса Telegram (`send_request`)

```python
from org.telegram.tgnet import TLRPC
from client_utils import send_request
from ui.bulletin import BulletinHelper


def get_self_full(account=None):
    req = TLRPC.TL_users_getFullUser()
    req.id = TLRPC.TL_inputUserSelf()

    def on_done(response, error):
        if error:
            BulletinHelper.show_error(f"Ошибка {error.code}: {error.text}")
            return
        BulletinHelper.show_success("Профиль получен!")

    send_request(req, on_done, account=account)
```

---

## 4. Работа с несколькими аккаунтами

Если у пользователя добавлено 2+ аккаунтов:
- Внутри `on_send_message_hook`, `pre_request_hook`, `post_request_hook`, `on_update_hook` и `on_updates_hook` в аргумент передаётся `account: int`, и SDK автоматически запоминает контекст аккаунта.
- Если вы отправляете запрос или сообщение из обработчика события, явно передавайте `account=account` или используйте `self.client(account)`!

```python
client = self.client(account)
messages_controller = client.get_messages_controller()
```
