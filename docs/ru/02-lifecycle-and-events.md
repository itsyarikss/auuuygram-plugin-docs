# 02. Жизненный цикл, потоки и логирование

Понимание того, когда плагин включается, выключается и в каком потоке выполняется его код — залог того, что приложение не будет зависать или разряжать батарею.

---

## Жизненный цикл `BasePlugin`

Вся логика плагина живёт в классе, который наследуется от `BasePlugin`:

```python
from base_plugin import BasePlugin, AppEvent


class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        # Вызывается при загрузке / включении плагина.
        # Здесь регистрируют хуки, пункты меню и начальную настройку.
        self.log("on_plugin_load")

        # Можно зарегистрировать функцию очистки — она вызовется при выключении плагина
        self.register_cleanup(self._on_cleanup)

    def on_plugin_unload(self):
        # Вызывается при выключении или перезагрузке плагина.
        # Все Xposed-хуки, Partial Hooks и пункты меню система чистит сама,
        # но свои фоновые потоки или открытые соединения нужно закрыть здесь.
        self.log("on_plugin_unload")

    def on_app_event(self, event_type: AppEvent):
        # Реакция на события жизненного цикла всего приложения
        if event_type == AppEvent.START:
            self.log("Приложение запустилось")
        elif event_type == AppEvent.RESUME:
            self.log("Приложение вышло из фона на экран")
        elif event_type == AppEvent.PAUSE:
            self.log("Приложение свернули в фон")
        elif event_type == AppEvent.STOP:
            self.log("Приложение останавливается")

    def _on_cleanup(self):
        self.log("Очистка ресурсов перед выгрузкой")
```

### События `AppEvent`
- `AppEvent.START` — старт приложения;
- `AppEvent.RESUME` — пользователь вернулся в приложение (оно на экране);
- `AppEvent.PAUSE` — приложение ушло в фон (хороший момент поставить на паузу ненужные задачи);
- `AppEvent.STOP` — приложение завершается.

### Безопасная остановка фоновых циклов (`self.stop_event`)
Если ваш плагин запускает цикл или таймер, **обязательно** проверяйте `self.stop_event.is_set()` (или ждите через `self.stop_event.wait(seconds)`). Когда пользователь выключит плагин, `stop_event` моментально перейдёт в активное состояние:

```python
import threading
from base_plugin import BasePlugin


class WorkerPlugin(BasePlugin):
    def on_plugin_load(self):
        self._thread = threading.Thread(target=self._loop, daemon=True)
        self._thread.start()

    def _loop(self):
        # Вместо time.sleep(5) используем wait(5) — при выключении плагина он прервётся сразу
        while not self.stop_event.wait(5):
            # Полезная фоновая работа
            pass
```

Также все задачи, запущенные через `run_on_ui_thread(...)`, `run_on_queue(...)` и `send_request(...)`, автоматически отменяются системой при выгрузке плагина!

---

## Потоки и очереди (`android_utils` и `client_utils`)

Android строго разделяет **главный поток интерфейса (UI Thread)** и **фоновые очереди**.
- Рисовать окна, показывать уведомления (`BulletinHelper`, `AlertDialogBuilder`), открывать фрагменты — **только на UI-потоке**.
- Ходить в интернет (`requests`), парсить HTML/JSON, читать/писать файлы — **только в фоне**.

### Запуск на UI-потоке: `run_on_ui_thread`

```python
from android_utils import run_on_ui_thread
from ui.bulletin import BulletinHelper

# Без задержки
run_on_ui_thread(lambda: BulletinHelper.show_info("Готово!"))

# С задержкой в миллисекундах (например, через 1.5 секунды)
run_on_ui_thread(lambda: BulletinHelper.show_success("Прошло 1.5 сек"), delay=1500)
```

> `BulletinHelper.show_info / show_success / show_error` внутри уже сами оборачиваются в `run_on_ui_thread`, но для работы с Android `View`, `Dialog` или фрагментами `run_on_ui_thread` обязателен.

### Запуск в фоновой очереди: `run_on_queue`

В клиенте уже есть готовые очереди `DispatchQueue` (не нужно плодить десятки своих потоков):

| Константа | Назначение |
| --- | --- |
| `PLUGINS_QUEUE` | Очередь по умолчанию для задач плагинов (рекомендуется) |
| `EXTERNAL_NETWORK_QUEUE` | Очередь для внешних сетевых запросов |
| `GLOBAL_QUEUE` | Общая фоновая очередь клиента |
| `STAGE_QUEUE` | Очередь обработки обновлений и сообщений |
| `SEARCH_QUEUE` | Поисковые операции |
| `CACHE_CLEAR_QUEUE` | Очистка кэша |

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
            BulletinHelper.show_error(f"Ошибка сети: {e}")

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)
```

---

## Логирование и отладка

У каждого плагина есть два простых способа писать в лог:

1. Быстрый метод `self.log(...)`:
```python
self.log("Сообщение отправлено")
```
2. Расширенный `self.logger` (с уровнями `info`, `warning`, `error`, `exception` из `log_utils`):
```python
self.logger.info("Старт")
self.logger.warning("Что-то странное")
self.logger.error("Не получилось")
```
3. Универсальный `log(data)` из `android_utils`: если передать туда словарь, список или Java-объект, он красиво отформатирует его содержимое для Logcat.

```python
from android_utils import log

log({"status": "ok", "count": 42})
```
