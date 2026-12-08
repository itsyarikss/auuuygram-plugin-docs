(() => {
  const UI_STRINGS = {
    ru: {
      searchPlaceholder: "Поиск по документации...",
      navTitle: "Разделы",
      platformCardTitle: "Android vs ПК",
      platformCardText:
        "Плагины работают на Android (сборка full, Python 3.11 / SDK 1.4.6.5). ПК-версия показывает только карточку файла .plugin в чате и не запускает код.",
      copy: "Копировать",
      copied: "Скопировано!",
      download: "Скачать .plugin",
      genTitle: "Генератор шаблона .plugin",
      genSubtitle: "Укажи метаданные и нужные возможности — сразу получишь готовый файл.",
      lblSendHook: "Перехват сообщений (.cmd)",
      lblSettings: "Экран настроек",
      lblMenuItem: "Пункт в меню сообщения",
      footerText: "AuuuyGram Plugins SDK 1.4.6.5 • Python 3.11 (Android full)",
      emptySearch: "Ничего не найдено по вашему запросу.",
    },
    en: {
      searchPlaceholder: "Search documentation...",
      navTitle: "Sections",
      platformCardTitle: "Android vs Desktop",
      platformCardText:
        "Plugins execute on Android (full flavor, Python 3.11 / SDK 1.4.6.5). Desktop only renders a .plugin preview card in chat and does not execute plugins.",
      copy: "Copy",
      copied: "Copied!",
      download: "Download .plugin",
      genTitle: "Interactive .plugin Template Generator",
      genSubtitle: "Customize metadata and modules, then copy or download a starter file.",
      lblSendHook: "Send message hook (.cmd)",
      lblSettings: "Settings screen",
      lblMenuItem: "Message context menu item",
      footerText: "AuuuyGram Plugins SDK 1.4.6.5 • Python 3.11 (Android full)",
      emptySearch: "No documentation sections matched your search.",
    },
  };

  const DOCS = {
    ru: [
      {
        id: "getting-started",
        nav: "1. Быстрый старт и формат",
        html: `
          <h1>1. Быстрый старт и устройство <code>.plugin</code></h1>
          <p class="lead">Плагин — это обычный скрипт на <b>Python 3.11</b> с расширением <code>.plugin</code>, который работает прямо внутри AuuuyGram на Android.</p>
          <div class="callout">
            <b>Важно:</b> плагины исполняются только на Android (в сборке <code>full</code>). На компьютере при отправке файла <code>.plugin</code> просто отображается информационная карточка (имя, автор, версия, описание, иконка).
          </div>
          <h2>Паспортные данные (метаданные)</h2>
          <table>
            <thead><tr><th>Поле</th><th>Обязательно</th><th>Описание</th><th>Пример</th></tr></thead>
            <tbody>
              <tr><td><code>__id__</code></td><td>Да</td><td>Уникальный ID (латиница, цифры, <code>_</code>, <code>-</code>, 2–32 символа)</td><td><code>"ping_pong"</code></td></tr>
              <tr><td><code>__name__</code></td><td>Да</td><td>Название в списке плагинов</td><td><code>"Ping Pong"</code></td></tr>
              <tr><td><code>__description__</code></td><td>Нет</td><td>Описание (поддерживается Markdown)</td><td><code>"Заменяет .ping на Pong!"</code></td></tr>
              <tr><td><code>__author__</code></td><td>Нет</td><td>Имя или <code>@username</code> автора</td><td><code>"@yourname"</code></td></tr>
              <tr><td><code>__version__</code></td><td>Нет</td><td>Версия (по умолчанию <code>"1.0"</code>)</td><td><code>"1.0.0"</code></td></tr>
              <tr><td><code>__icon__</code></td><td>Нет</td><td>Стикер-иконка: <code>"ИмяПака/индекс"</code></td><td><code>"exteraPlugins/1"</code></td></tr>
              <tr><td><code>__app_version__</code> / <code>__min_version__</code></td><td>Нет</td><td>Минимальная версия клиента</td><td><code>"&gt;=13.2.1"</code></td></tr>
              <tr><td><code>__sdk_version__</code></td><td>Нет</td><td>Требуемая версия SDK (сейчас <code>1.4.6.5</code>)</td><td><code>"&gt;=1.4.6.4"</code></td></tr>
              <tr><td><code>__requirements__</code></td><td>Нет</td><td>Дополнительные пакеты PyPI для <code>pip</code></td><td><code>["pytz"]</code></td></tr>
            </tbody>
          </table>
          <h2>Первый плагин за 1 минуту</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "ping_pong"
__name__ = "Ping Pong"
__description__ = "Заменяет .ping на Pong!"
__author__ = "AuuuyAuthor"
__version__ = "1.0.0"
__sdk_version__ = "&gt;=1.4.6.4"


class PingPongPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        if not isinstance(getattr(params, "message", None), str):
            return HookResult()
        if params.message.strip().lower() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>
        `,
      },
      {
        id: "lifecycle",
        nav: "2. Жизненный цикл и потоки",
        html: `
          <h1>2. Жизненный цикл, потоки и логи</h1>
          <p class="lead">Чтобы клиент не зависал и не грел телефон, UI-код должен идти на главном потоке, а сеть и тяжёлые операции — в фоновых очередях.</p>
          <h2>Методы <code>BasePlugin</code></h2>
          <pre data-lang="python">from base_plugin import BasePlugin, AppEvent

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.log("Плагин включён")
        self.register_cleanup(lambda: self.log("Ресурсы освобождены"))

    def on_plugin_unload(self):
        self.log("Плагин выключен")

    def on_app_event(self, event_type: AppEvent):
        # AppEvent.START, AppEvent.RESUME, AppEvent.PAUSE, AppEvent.STOP
        if event_type == AppEvent.PAUSE:
            self.log("Приложение свернулось в фон")</pre>
          <h2>Безопасные потоки и остановка (<code>stop_event</code>)</h2>
          <pre data-lang="python">import requests
from android_utils import run_on_ui_thread
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from ui.bulletin import BulletinHelper

def check_ip():
    def worker():
        r = requests.get("https://api.ipify.org?format=json", timeout=5)
        ip = r.json().get("ip", "?")
        run_on_ui_thread(lambda: BulletinHelper.show_info(f"IP: {ip}"))

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)</pre>
          <div class="callout info">
            Для циклов в своих потоках используйте <code>while not self.stop_event.wait(5):</code> вместо <code>time.sleep(5)</code> — тогда при выключении плагина поток остановится мгновенно.
          </div>
        `,
      },
      {
        id: "telegram-hooks",
        nav: "3. Хуки Telegram",
        html: `
          <h1>3. Перехват сообщений, запросов и обновлений</h1>
          <p class="lead">Каждый Telegram-хук возвращает <code>HookResult(strategy=...)</code>.</p>
          <table>
            <thead><tr><th>Стратегия</th><th>Действие</th></tr></thead>
            <tbody>
              <tr><td><code>HookStrategy.DEFAULT</code></td><td>Ничего не менять, пропустить дальше</td></tr>
              <tr><td><code>HookStrategy.MODIFY</code></td><td>Применить изменения и передать следующим плагинам</td></tr>
              <tr><td><code>HookStrategy.MODIFY_FINAL</code></td><td>Применить изменения и остановить остальные плагины</td></tr>
              <tr><td><code>HookStrategy.CANCEL</code></td><td>Полностью отменить отправку, запрос или обновление</td></tr>
            </tbody>
          </table>
          <h2>Перехват исходящих сообщений + Markdown</h2>
          <pre data-lang="python">from java.util import ArrayList
from base_plugin import BasePlugin, HookResult, HookStrategy
from markdown_utils import parse_markdown

class CmdPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if isinstance(text, str) and text.strip() == ".bold":
            parsed = parse_markdown("**Жирный текст** и \`код\`")
            params.message = parsed.text
            params.entities = ArrayList()
            for ent in parsed.entities:
                params.entities.add(ent.to_tlrpc_object())
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>
          <h2>TLRPC-запросы и обновления</h2>
          <pre data-lang="python">def on_plugin_load(self):
    self.add_hook("TL_messages_setTyping")

def pre_request_hook(self, request_name: str, account: int, request):
    if request_name == "TL_messages_setTyping":
        return HookResult(strategy=HookStrategy.CANCEL)
    return HookResult()</pre>
        `,
      },
      {
        id: "settings-ui",
        nav: "4. Настройки, меню и окна",
        html: `
          <h1>4. Экран настроек, пункты меню и уведомления</h1>
          <h2>Конструктор настроек (<code>ui.settings</code>)</h2>
          <pre data-lang="python">from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper

def create_settings(self):
    return [
        Header(text="Основные"),
        Switch(key="active", text="Включить", default=True),
        Selector(key="mode", text="Режим", default=0, items=["Тихий", "Обычный"]),
        Input(key="prefix", text="Префикс", default="."),
        EditText(key="note", hint="Заметка...", multiline=True),
        Divider(text="Сохраняется автоматически"),
        Text(
            text="Сбросить",
            red=True,
            on_click=lambda v: (
                self.set_setting("prefix", ".", reload_settings=True),
                BulletinHelper.show_success("Сброшено"),
            ),
        ),
    ]</pre>
          <h2>Пункты меню (<code>MenuItemType</code>)</h2>
          <p>Доступные места: <code>MESSAGE_CONTEXT_MENU</code>, <code>CHAT_ACTION_MENU</code>, <code>PROFILE_ACTION_MENU</code>, <code>MAIN_MENU</code>, <code>DRAWER_MENU</code>.</p>
          <pre data-lang="python">from base_plugin import MenuItemData, MenuItemType
from android_utils import copy_to_clipboard

def on_plugin_load(self):
    self.add_menu_item(
        MenuItemData(
            menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
            text="Скопировать ID",
            icon="msg_copy",
            on_click=lambda ctx: copy_to_clipboard(str(ctx["message"].getId())) if ctx.get("message") else None,
        )
    )</pre>
          <h2>Диалоги (<code>AlertDialogBuilder</code>)</h2>
          <pre data-lang="python">from ui.alert import AlertDialogBuilder
from client_utils import get_last_fragment
from android_utils import run_on_ui_thread

def ask_user():
    def _show():
        frag = get_last_fragment()
        if frag and frag.getParentActivity():
            AlertDialogBuilder(frag.getParentActivity()) \\
                .set_title("Готово") \\
                .set_message("Диалог из плагина") \\
                .set_positive_button("OK", lambda d, w: d.dismiss()) \\
                .show()
    run_on_ui_thread(_show)</pre>
        `,
      },
      {
        id: "xposed-partial",
        nav: "5. Xposed и Partial Hooks",
        html: `
          <h1>5. Xposed-хуки и Partial Hooks</h1>
          <p class="lead">Позволяют перехватывать внутренние Java/Kotlin-методы приложения или точечные инструкции внутри метода.</p>
          <h2>Xposed-хуки и фильтры <code>HookFilter</code></h2>
          <pre data-lang="python">from base_plugin import MethodHook, HookFilter, hook_filters
from hook_utils import get_method

class FastHook(MethodHook):
    @hook_filters(HookFilter.ArgumentNotNull(0))
    def after_hooked_method(self, param):
        # Вызывается только если первый аргумент != null
        pass

# В on_plugin_load:
m = get_method("org.telegram.messenger.BuildVars", "getAppName")
self.hook_method(m, after=lambda param: param.setResult(f"{param.getResult()} ✨"))</pre>
          <h2>Partial Hooks (SDK &gt;= 1.4.6.4)</h2>
          <p>Методы: <code>hook_call_site</code>, <code>hook_field_read</code>, <code>hook_field_write</code>, <code>hook_string_constant</code>, <code>hook_return_value</code>.</p>
          <pre data-lang="python">from hook_utils import get_method

self.hook_call_site(
    get_method("org.telegram.ui.Cells.DialogCell", "buildLayout"),
    get_method("org.telegram.messenger.UserObject", "getUserName", "org.telegram.tgnet.TLRPC$User"),
    lambda chain: ("✦ " + r) if (r := chain.proceed()) is not None else None,
)</pre>
        `,
      },
      {
        id: "packages-perf",
        nav: "6. Пакеты pip, безопасность и батарея",
        html: `
          <h1>6. Библиотеки, безопасность и оптимизация батареи</h1>
          <h2>Встроенные в APK библиотеки Python</h2>
          <p>Не требуют скачивания через <code>pip</code>: <code>requests</code>, <code>beautifulsoup4</code>, <code>lxml</code>, <code>pillow</code>, <code>PyYAML</code>, <code>packaging</code>, <code>debugpy</code>.</p>
          <h2>Анализатор безопасности и Safe Mode</h2>
          <ul>
            <li><b>Plugin Analyzer</b> проверяет код при установке (сеть, файлы, рефлексия, <code>eval</code>/<code>exec</code>). Не обфусцируйте код!</li>
            <li><b>Watchdog + Safe Mode</b> автоматически отключат плагины при серии крашей при запуске.</li>
          </ul>
          <h2>Чеклист: чтобы телефон не грелся</h2>
          <ul>
            <li>Никакой сети или тяжёлых вычислений в <code>onDraw</code> / <code>buildLayout</code> / UI-потоке.</li>
            <li>Кэшируйте результаты <code>get_method</code> и <code>get_field</code> один раз при загрузке плагина.</li>
            <li>Используйте <code>@hook_filters(...)</code> в частых хуках списков чатов и сообщений.</li>
            <li>Проверяйте <code>self.stop_event.wait(...)</code> и учитывайте <code>AppEvent.PAUSE</code>.</li>
          </ul>
        `,
      },
    ],
    en: [
      {
        id: "getting-started",
        nav: "1. Getting Started & Format",
        html: `
          <h1>1. Getting Started & <code>.plugin</code> Format</h1>
          <p class="lead">Plugins are <b>Python 3.11</b> scripts saved with the <code>.plugin</code> extension running inside AuuuyGram on Android.</p>
          <div class="callout">
            <b>Platform note:</b> Plugins execute only on Android (<code>full</code> flavor, SDK <code>1.4.6.5</code>). Desktop only renders a preview card for <code>.plugin</code> files in chat.
          </div>
          <h2>Metadata Variables</h2>
          <table>
            <thead><tr><th>Variable</th><th>Required</th><th>Description</th><th>Example</th></tr></thead>
            <tbody>
              <tr><td><code>__id__</code></td><td>Yes</td><td>Unique ID (2–32 chars: letters, digits, <code>_</code>, <code>-</code>)</td><td><code>"ping_pong"</code></td></tr>
              <tr><td><code>__name__</code></td><td>Yes</td><td>Display title shown in UI</td><td><code>"Ping Pong"</code></td></tr>
              <tr><td><code>__description__</code></td><td>No</td><td>Plugin description (supports Markdown)</td><td><code>"Replaces .ping with Pong!"</code></td></tr>
              <tr><td><code>__author__</code></td><td>No</td><td>Author name or handle</td><td><code>"@yourname"</code></td></tr>
              <tr><td><code>__version__</code></td><td>No</td><td>Version string (default <code>"1.0"</code>)</td><td><code>"1.0.0"</code></td></tr>
              <tr><td><code>__icon__</code></td><td>No</td><td>Sticker icon: <code>"PackShortName/index"</code></td><td><code>"exteraPlugins/1"</code></td></tr>
              <tr><td><code>__app_version__</code> / <code>__min_version__</code></td><td>No</td><td>Minimum client version</td><td><code>"&gt;=13.2.1"</code></td></tr>
              <tr><td><code>__sdk_version__</code></td><td>No</td><td>Required Python SDK version (<code>1.4.6.5</code>)</td><td><code>"&gt;=1.4.6.4"</code></td></tr>
              <tr><td><code>__requirements__</code></td><td>No</td><td>Extra PyPI dependencies</td><td><code>["pytz"]</code></td></tr>
            </tbody>
          </table>
          <h2>First Plugin</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "ping_pong"
__name__ = "Ping Pong"
__description__ = "Replaces .ping with Pong!"
__author__ = "AuuuyAuthor"
__version__ = "1.0.0"
__sdk_version__ = "&gt;=1.4.6.4"


class PingPongPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        if not isinstance(getattr(params, "message", None), str):
            return HookResult()
        if params.message.strip().lower() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>
        `,
      },
      {
        id: "lifecycle",
        nav: "2. Lifecycle & Threading",
        html: `
          <h1>2. Lifecycle, Threads & Logging</h1>
          <p class="lead">Keep UI calls on the main thread and move HTTP requests or blocking I/O to background queues.</p>
          <h2><code>BasePlugin</code> Lifecycle</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, AppEvent

class MyPlugin(BasePlugin):
    def on_plugin_load(self):
        self.log("Plugin loaded")
        self.register_cleanup(lambda: self.log("Cleaned up"))

    def on_plugin_unload(self):
        self.log("Plugin unloaded")

    def on_app_event(self, event_type: AppEvent):
        # AppEvent.START, RESUME, PAUSE, STOP
        if event_type == AppEvent.PAUSE:
            self.log("App moved to background")</pre>
          <h2>Background Queues & UI Thread</h2>
          <pre data-lang="python">import requests
from android_utils import run_on_ui_thread
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from ui.bulletin import BulletinHelper

def check_ip():
    def worker():
        r = requests.get("https://api.ipify.org?format=json", timeout=5)
        ip = r.json().get("ip", "?")
        run_on_ui_thread(lambda: BulletinHelper.show_info(f"IP: {ip}"))

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)</pre>
          <div class="callout info">
            Use <code>while not self.stop_event.wait(5):</code> in custom worker threads so loops stop immediately on plugin unload.
          </div>
        `,
      },
      {
        id: "telegram-hooks",
        nav: "3. Telegram Hooks",
        html: `
          <h1>3. Telegram Hooks (Messages, Requests & Updates)</h1>
          <table>
            <thead><tr><th>Strategy</th><th>Behavior</th></tr></thead>
            <tbody>
              <tr><td><code>HookStrategy.DEFAULT</code></td><td>Do not modify</td></tr>
              <tr><td><code>HookStrategy.MODIFY</code></td><td>Apply changes and continue plugin chain</td></tr>
              <tr><td><code>HookStrategy.MODIFY_FINAL</code></td><td>Apply changes and stop remaining plugins</td></tr>
              <tr><td><code>HookStrategy.CANCEL</code></td><td>Cancel sending, request dispatch, or update</td></tr>
            </tbody>
          </table>
          <h2>Outgoing Message Hook + Markdown</h2>
          <pre data-lang="python">from java.util import ArrayList
from base_plugin import BasePlugin, HookResult, HookStrategy
from markdown_utils import parse_markdown

class CmdPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if isinstance(text, str) and text.strip() == ".bold":
            parsed = parse_markdown("**Bold** and \`code\`")
            params.message = parsed.text
            params.entities = ArrayList()
            for ent in parsed.entities:
                params.entities.add(ent.to_tlrpc_object())
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>
        `,
      },
      {
        id: "settings-ui",
        nav: "4. Settings UI, Menus & Dialogs",
        html: `
          <h1>4. Settings UI, Menu Items & Dialogs</h1>
          <h2>Settings Widgets (<code>ui.settings</code>)</h2>
          <pre data-lang="python">from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper

def create_settings(self):
    return [
        Header(text="General"),
        Switch(key="active", text="Enable", default=True),
        Selector(key="mode", text="Mode", default=0, items=["Quiet", "Normal"]),
        Input(key="prefix", text="Prefix", default="."),
        EditText(key="note", hint="Notes...", multiline=True),
        Divider(text="Persisted automatically"),
        Text(
            text="Reset",
            red=True,
            on_click=lambda v: (
                self.set_setting("prefix", ".", reload_settings=True),
                BulletinHelper.show_success("Reset done"),
            ),
        ),
    ]</pre>
          <h2>Menu Items (<code>MenuItemType</code>)</h2>
          <p>Supported targets: <code>MESSAGE_CONTEXT_MENU</code>, <code>CHAT_ACTION_MENU</code>, <code>PROFILE_ACTION_MENU</code>, <code>MAIN_MENU</code>, <code>DRAWER_MENU</code>.</p>
          <pre data-lang="python">from base_plugin import MenuItemData, MenuItemType
from android_utils import copy_to_clipboard

def on_plugin_load(self):
    self.add_menu_item(
        MenuItemData(
            menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
            text="Copy Message ID",
            icon="msg_copy",
            on_click=lambda ctx: copy_to_clipboard(str(ctx["message"].getId())) if ctx.get("message") else None,
        )
    )</pre>
        `,
      },
      {
        id: "xposed-partial",
        nav: "5. Xposed & Partial Hooks",
        html: `
          <h1>5. Xposed Hooks & Partial Hooks</h1>
          <h2>Xposed Hooks & <code>HookFilter</code></h2>
          <pre data-lang="python">from base_plugin import MethodHook, HookFilter, hook_filters
from hook_utils import get_method

class FastHook(MethodHook):
    @hook_filters(HookFilter.ArgumentNotNull(0))
    def after_hooked_method(self, param):
        pass

m = get_method("org.telegram.messenger.BuildVars", "getAppName")
self.hook_method(m, after=lambda param: param.setResult(f"{param.getResult()} ✨"))</pre>
          <h2>Partial Hooks (SDK &gt;= 1.4.6.4)</h2>
          <p>Available: <code>hook_call_site</code>, <code>hook_field_read</code>, <code>hook_field_write</code>, <code>hook_string_constant</code>, <code>hook_return_value</code>.</p>
          <pre data-lang="python">from hook_utils import get_method

self.hook_call_site(
    get_method("org.telegram.ui.Cells.DialogCell", "buildLayout"),
    get_method("org.telegram.messenger.UserObject", "getUserName", "org.telegram.tgnet.TLRPC$User"),
    lambda chain: ("✦ " + r) if (r := chain.proceed()) is not None else None,
)</pre>
        `,
      },
      {
        id: "packages-perf",
        nav: "6. Packages, Security & Battery",
        html: `
          <h1>6. Packages (<code>pip</code>), Security Analyzer & Performance</h1>
          <h2>Pre-installed Packages in APK</h2>
          <p>Ready out of the box: <code>requests</code>, <code>beautifulsoup4</code>, <code>lxml</code>, <code>pillow</code>, <code>PyYAML</code>, <code>packaging</code>, <code>debugpy</code>.</p>
          <h2>Security & Battery Tips</h2>
          <ul>
            <li>Never obfuscate plugins with encrypted payloads + <code>eval</code>/<code>exec</code>.</li>
            <li>Keep hot UI hooks (<code>DialogCell</code>, <code>ChatMessageCell</code>) guarded by <code>@hook_filters(...)</code> and cache <code>get_method</code> lookups in <code>on_plugin_load()</code>.</li>
            <li>Respect <code>AppEvent.PAUSE</code> and <code>self.stop_event</code> to save battery.</li>
          </ul>
        `,
      },
    ],
  };

  let state = {
    lang: localStorage.getItem("auuuy_docs_lang") || "ru",
    theme: localStorage.getItem("auuuy_docs_theme") || "dark",
    activeId: "getting-started",
    query: "",
  };

  const navList = document.getElementById("navList");
  const contentContainer = document.getElementById("contentContainer");
  const searchInput = document.getElementById("searchInput");
  const sidebar = document.getElementById("sidebar");

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightPython(code) {
    const tokenRe = /(#[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:from|import|class|def|return|if|elif|else|for|in|not|and|or|while|with|as|pass|lambda|True|False|None|try|except)\b|\b\d+(?:\.\d+)?\b)/g;
    let out = "";
    let lastIndex = 0;
    for (const match of code.matchAll(tokenRe)) {
      const idx = match.index;
      if (idx > lastIndex) {
        out += escapeHtml(code.slice(lastIndex, idx));
      }
      const tok = match[0];
      let cls = "tok-num";
      if (tok.startsWith("#")) cls = "tok-com";
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = "tok-str";
      else if (/^[a-zA-Z]/.test(tok)) cls = "tok-kw";
      out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      lastIndex = idx + tok.length;
    }
    if (lastIndex < code.length) {
      out += escapeHtml(code.slice(lastIndex));
    }
    return out;
  }

  function enhanceCodeBlocks(root) {
    const strings = UI_STRINGS[state.lang];
    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.parentElement && pre.parentElement.classList.contains("code-block")) {
        return;
      }
      const raw = pre.textContent;
      const wrapper = document.createElement("div");
      wrapper.className = "code-block";

      const header = document.createElement("div");
      header.className = "code-header";
      header.innerHTML = `<span class="code-lang">${pre.dataset.lang || "python"}</span>`;

      const copyBtn = document.createElement("button");
      copyBtn.className = "mini-btn";
      copyBtn.textContent = strings.copy;
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(raw);
        copyBtn.textContent = strings.copied;
        setTimeout(() => (copyBtn.textContent = UI_STRINGS[state.lang].copy), 1400);
      });

      header.appendChild(copyBtn);

      const codeEl = document.createElement("code");
      codeEl.innerHTML = highlightPython(raw);
      pre.textContent = "";
      pre.appendChild(codeEl);

      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);
    });
  }

  function renderDocs() {
    const strings = UI_STRINGS[state.lang];
    const items = DOCS[state.lang];
    const q = state.query.trim().toLowerCase();

    document.documentElement.lang = state.lang;
    document.documentElement.dataset.theme = state.theme;
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
    searchInput.placeholder = strings.searchPlaceholder;
    document.getElementById("navTitle").textContent = strings.navTitle;
    document.getElementById("platformCardTitle").textContent = strings.platformCardTitle;
    document.getElementById("platformCardText").textContent = strings.platformCardText;
    document.getElementById("genTitle").textContent = strings.genTitle;
    document.getElementById("genSubtitle").textContent = strings.genSubtitle;
    document.getElementById("lblSendHook").textContent = strings.lblSendHook;
    document.getElementById("lblSettings").textContent = strings.lblSettings;
    document.getElementById("lblMenuItem").textContent = strings.lblMenuItem;
    document.getElementById("genCopyBtn").textContent = strings.copy;
    document.getElementById("genDownloadBtn").textContent = strings.download;
    document.getElementById("footerText").textContent = strings.footerText;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });

    navList.innerHTML = "";
    contentContainer.innerHTML = "";

    let visibleCount = 0;
    items.forEach((sec) => {
      const btn = document.createElement("button");
      btn.className = "nav-link" + (sec.id === state.activeId ? " active" : "");
      btn.textContent = sec.nav;
      btn.addEventListener("click", () => {
        state.activeId = sec.id;
        sidebar.classList.remove("open");
        const target = document.getElementById("sec-" + sec.id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        navList.querySelectorAll(".nav-link").forEach((el) => el.classList.remove("active"));
        btn.classList.add("active");
      });
      navList.appendChild(btn);

      const div = document.createElement("section");
      div.className = "doc-section";
      div.id = "sec-" + sec.id;
      div.innerHTML = sec.html;
      if (q && !div.textContent.toLowerCase().includes(q)) {
        div.classList.add("hidden");
      } else {
        visibleCount += 1;
      }
      enhanceCodeBlocks(div);
      contentContainer.appendChild(div);
    });

    if (q && visibleCount === 0) {
      const empty = document.createElement("div");
      empty.className = "callout";
      empty.textContent = strings.emptySearch;
      contentContainer.appendChild(empty);
    }
  }

  function buildGeneratedCode() {
    const id = (document.getElementById("genId").value || "my_plugin").trim();
    const name = (document.getElementById("genName").value || "My Plugin").trim();
    const author = (document.getElementById("genAuthor").value || "Author").trim();
    const version = (document.getElementById("genVersion").value || "1.0.0").trim();
    const useSend = document.getElementById("genSendHook").checked;
    const useSettings = document.getElementById("genSettings").checked;
    const useMenu = document.getElementById("genMenuItem").checked;

    const baseImports = ["BasePlugin"];
    if (useSend) baseImports.push("HookResult", "HookStrategy");
    if (useMenu) baseImports.push("MenuItemData", "MenuItemType");

    const lines = [`from base_plugin import ${baseImports.join(", ")}`];
    if (useSettings) lines.push("from ui.settings import Header, Switch, Input");
    if (useMenu) lines.push("from ui.bulletin import BulletinHelper");

    lines.push(
      "",
      `__id__ = "${id}"`,
      `__name__ = "${name}"`,
      `__description__ = "Generated AuuuyGram plugin template"`,
      `__author__ = "${author}"`,
      `__version__ = "${version}"`,
      `__min_version__ = ">=13.2.1"`,
      `__sdk_version__ = ">=1.4.6.4"`,
      "",
      "",
      "class CustomPlugin(BasePlugin):",
      "    def on_plugin_load(self):"
    );

    if (!useSend && !useMenu) {
      lines.push("        self.log('Loaded')");
    } else {
      if (useSend) lines.push("        self.add_on_send_message_hook()");
      if (useMenu) {
        lines.push(
          "        self.add_menu_item(",
          "            MenuItemData(",
          "                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,",
          "                text=\"Run plugin action\",",
          "                icon=\"msg_info\",",
          "                on_click=self._on_menu_click,",
          "            )",
          "        )"
        );
      }
    }

    if (useSettings) {
      lines.push(
        "",
        "    def create_settings(self):",
        "        return [",
        "            Header(text=\"Settings\"),",
        "            Switch(key=\"enabled\", text=\"Enabled\", default=True),",
        "            Input(key=\"prefix\", text=\"Prefix\", default=\".\"),",
        "        ]"
      );
    }

    if (useSend) {
      lines.push(
        "",
        "    def on_send_message_hook(self, account: int, params):"
      );
      if (useSettings) {
        lines.push(
          "        if not self.get_setting(\"enabled\", True):",
          "            return HookResult()"
        );
      }
      lines.push(
        "        text = getattr(params, \"message\", None)",
        "        if isinstance(text, str) and text.strip() == \".ping\":",
        "            params.message = \"Pong!\"",
        "            return HookResult(strategy=HookStrategy.MODIFY, params=params)",
        "        return HookResult()"
      );
    }

    if (useMenu) {
      lines.push(
        "",
        "    def _on_menu_click(self, context: dict):",
        "        msg = context.get(\"message\")",
        "        if msg:",
        "            BulletinHelper.show_info(f\"Message ID: {msg.getId()}\")"
      );
    }

    const code = lines.join("\n") + "\n";
    document.getElementById("genFileName").textContent = `${id}.plugin`;
    document.getElementById("genPreview").innerHTML = highlightPython(code);
    return { id, code };
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("auuuy_docs_lang", state.lang);
      renderDocs();
      buildGeneratedCode();
    });
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("auuuy_docs_theme", state.theme);
    renderDocs();
  });

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderDocs();
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  ["genId", "genName", "genAuthor", "genVersion", "genSendHook", "genSettings", "genMenuItem"].forEach((id) => {
    document.getElementById(id).addEventListener("input", buildGeneratedCode);
    document.getElementById(id).addEventListener("change", buildGeneratedCode);
  });

  document.getElementById("genCopyBtn").addEventListener("click", () => {
    const { code } = buildGeneratedCode();
    navigator.clipboard.writeText(code);
    const btn = document.getElementById("genCopyBtn");
    btn.textContent = UI_STRINGS[state.lang].copied;
    setTimeout(() => (btn.textContent = UI_STRINGS[state.lang].copy), 1400);
  });

  document.getElementById("genDownloadBtn").addEventListener("click", () => {
    const { id, code } = buildGeneratedCode();
    const blob = new Blob([code], { type: "text/x-python;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${id}.plugin`;
    a.click();
    URL.revokeObjectURL(url);
  });

  renderDocs();
  buildGeneratedCode();
})();
