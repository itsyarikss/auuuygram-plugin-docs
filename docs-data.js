window.AUUUY_DOCS = (() => {
  const UI_STRINGS = {
    ru: {
      searchPlaceholder: "Поиск по документации...",
      modalPlaceholder: "Введите ключевое слово (например: send_photo, HookFilter, MenuItem)...",
      tocTitle: "На этой странице",
      sidebarNoteTitle: "Android • Python 3.11",
      sidebarNoteBody:
        "Плагины работают в Android-сборке full (SDK 1.4.6.5). На ПК отображается только красивая карточка предпросмотра .plugin в чате.",
      copy: "Копировать",
      copied: "Скопировано!",
      download: "Скачать .plugin",
      prev: "Назад",
      next: "Далее",
      emptySearch: "Ничего не найдено по вашему запросу.",
      searchHint: "Начните вводить запрос — поиск работает по всем разделам, заголовкам и методам.",
      genTitle: "Генератор шаблона .plugin",
      genSubtitle: "Отметь нужные модули, задай паспортные данные и скачай готовый файл.",
      lblSendHook: "Перехват команд (.ping)",
      lblSettings: "Экран настроек",
      lblMenuItem: "Кнопка в меню сообщения",
      lblQueue: "Фоновая очередь (run_on_queue)",
      footer: "AuuuyGram Plugins SDK 1.4.6.5 • Python 3.11 • Документация для разработчиков",
    },
    en: {
      searchPlaceholder: "Search documentation...",
      modalPlaceholder: "Search guides, classes, hooks (e.g. send_photo, HookFilter, MenuItem)...",
      tocTitle: "On this page",
      sidebarNoteTitle: "Android • Python 3.11",
      sidebarNoteBody:
        "Plugins execute on Android (full flavor, SDK 1.4.6.5). Desktop only displays a .plugin preview card in chat and does not execute code.",
      copy: "Copy",
      copied: "Copied!",
      download: "Download .plugin",
      prev: "Previous",
      next: "Next",
      emptySearch: "No documentation matched your query.",
      searchHint: "Type to search across all guides, headings, classes, and API references.",
      genTitle: "Interactive .plugin Template Generator",
      genSubtitle: "Configure metadata and features, then copy or download a starter .plugin file.",
      lblSendHook: "Send message hook (.ping)",
      lblSettings: "Settings UI screen",
      lblMenuItem: "Message context menu item",
      lblQueue: "Background queue (run_on_queue)",
      footer: "AuuuyGram Plugins SDK 1.4.6.5 • Python 3.11 • Developer Reference",
    },
  };

  const NAV_GROUPS = {
    ru: [
      {
        label: "Начало работы",
        items: [
          { id: "overview", title: "Обзор платформы" },
          { id: "getting-started", title: "Быстрый старт и .plugin" },
          { id: "lifecycle", title: "Жизненный цикл и потоки" },
        ],
      },
      {
        label: "Работа с Telegram",
        items: [
          { id: "telegram-hooks", title: "Перехват сообщений и запросов" },
          { id: "client-media", title: "Отправка медиа, edit и Client" },
        ],
      },
      {
        label: "Интерфейс и меню",
        items: [
          { id: "settings-ui", title: "Экран настроек (ui.settings)" },
          { id: "menus-dialogs", title: "Меню, уведомления и диалоги" },
        ],
      },
      {
        label: "Продвинутое",
        items: [
          { id: "xposed-partial", title: "Xposed и Partial Hooks" },
          { id: "files-intents", title: "Файлы и Intents (ссылки)" },
          { id: "security-perf", title: "Пакеты pip, защита и батарея" },
        ],
      },
      {
        label: "Инструменты",
        items: [{ id: "generator", title: "Генератор .plugin" }],
      },
    ],
    en: [
      {
        label: "Getting Started",
        items: [
          { id: "overview", title: "Platform Overview" },
          { id: "getting-started", title: "Quick Start & .plugin" },
          { id: "lifecycle", title: "Lifecycle & Threading" },
        ],
      },
      {
        label: "Core Telegram SDK",
        items: [
          { id: "telegram-hooks", title: "Message, Request & Update Hooks" },
          { id: "client-media", title: "AccountClient, Media & Edit" },
        ],
      },
      {
        label: "UI & Interaction",
        items: [
          { id: "settings-ui", title: "Settings Screen (ui.settings)" },
          { id: "menus-dialogs", title: "Menu Items, Bulletins & Alerts" },
        ],
      },
      {
        label: "Advanced",
        items: [
          { id: "xposed-partial", title: "Xposed & Partial Hooks" },
          { id: "files-intents", title: "Files & Intents Manager" },
          { id: "security-perf", title: "Packages, Security & Battery" },
        ],
      },
      {
        label: "Tools",
        items: [{ id: "generator", title: ".plugin Generator" }],
      },
    ],
  };

  const PAGES = {
    ru: {
      overview: {
        group: "Начало работы",
        title: "Документация плагинов AuuuyGram",
        lead: "Создавай расширения на Python 3.11 прямо внутри Telegram-клиента: команды в чатах, кнопки в меню, экраны настроек, сетевые запросы и точечные патчи логики приложения.",
        html: `
          <div class="hero-box">
            <span class="hero-badge">Python 3.11 • Chaquopy • SDK 1.4.6.5</span>
            <p>Вся система плагинов работает на движке exteraGram SDK прямо внутри Android-клиента (сборка <code>full</code>). Тебе не нужно пересобирать APK — достаточно написать один <code>.plugin</code>-файл на Python и отправить его в чат.</p>
            <div class="hero-actions">
              <a class="btn primary" href="#getting-started">Начать с нуля →</a>
              <a class="btn" href="#generator">Сгенерировать шаблон</a>
              <a class="btn" href="https://github.com/itsyarikss/auuuygram-plugin-docs/tree/main/examples" target="_blank" rel="noopener">Примеры на GitHub</a>
            </div>
          </div>

          <h2 id="what-plugins-can-do">Что умеют плагины</h2>
          <div class="card-grid">
            <a class="feature-card" href="#telegram-hooks">
              <div class="feature-card-title">Чат-команды и фильтры</div>
              <p>Перехватывай исходящие сообщения, подменяй текст/Markdown, отменяй <code>setTyping</code> или читай входящие обновления.</p>
            </a>
            <a class="feature-card" href="#settings-ui">
              <div class="feature-card-title">Нативные экраны настроек</div>
              <p>Собирай настройки из <code>Switch</code>, <code>Selector</code>, <code>Input</code>, <code>EditText</code>, <code>Text</code> и вложенных страниц без XML.</p>
            </a>
            <a class="feature-card" href="#menus-dialogs">
              <div class="feature-card-title">Кнопки в меню Telegram</div>
              <p>Встраивай свои действия в меню сообщения, шапку чата, профиль, боковую шторку и главное меню.</p>
            </a>
            <a class="feature-card" href="#xposed-partial">
              <div class="feature-card-title">Xposed и Partial Hooks</div>
              <p>Меняй любые внутренние Java/Kotlin-методы, вызовы, чтения полей и строковые константы.</p>
            </a>
          </div>

          <h2 id="android-vs-pc">Как работают Android и ПК-версия</h2>
          <div class="callout warn">
            <div class="callout-title">Важная разница между платформами</div>
            <p>Исполнение Python-плагинов работает <b>только на Android</b> в сборке <code>full</code> (в ней встроен Python 3.11 и <code>SDK 1.4.6.5</code>).</p>
            <p style="margin-bottom:0">Компьютерная версия (<code>AuuuyGram.exe</code>) плагины не запускает — если скинуть <code>.plugin</code> в чат, ПК-клиент просто покажет красивую карточку предпросмотра с названием, автором, версией, описанием и стикер-иконкой.</p>
          </div>

          <h2 id="architecture">Как устроен движок изнутри</h2>
          <ul>
            <li><b>Движок Python:</b> Chaquopy запускает Python 3.11 внутри процесса приложения и подключает встроенный SDK (<code>base_plugin</code>, <code>client_utils</code>, <code>hook_utils</code>, <code>ui.*</code>, <code>file_utils</code>, <code>intents</code>).</li>
            <li><b>Умные хуки:</b> сетевые и UI-хуки поддерживают Java-фильтры <code>@hook_filters</code>, чтобы Python не дёргался впустую.</li>
            <li><b>Защита от вылетов:</b> перед установкой код сканирует <b>Plugin Analyzer</b>, а при крашах на старте срабатывает <b>Safe Mode</b> + <b>PluginsWatchdog</b>.</li>
          </ul>
        `,
      },

      "getting-started": {
        group: "Начало работы",
        title: "Быстрый старт и устройство .plugin",
        lead: "Всё, что нужно знать, чтобы за 2 минуты написать и установить свой первый плагин.",
        html: `
          <h2 id="anatomy">Структура файла <code>.plugin</code></h2>
          <p>Файл <code>.plugin</code> — это обычный Python-скрипт в кодировке UTF-8. Вверху файла указываются метаданные («паспорт» плагина), а ниже описывается класс-наследник <code>BasePlugin</code>.</p>

          <h2 id="metadata">Таблица метаданных</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Поле</th><th>Обязательно</th><th>Формат и пояснение</th><th>Пример</th></tr></thead>
              <tbody>
                <tr><td><code>__id__</code></td><td><b>Да</b></td><td>Уникальный ID: только латиница, цифры, <code>_</code>, <code>-</code>; от 2 до 32 символов, начинается с буквы (<code>^[a-zA-Z][a-zA-Z0-9_-]{1,31}$</code>).</td><td><code>"hello_commands"</code></td></tr>
                <tr><td><code>__name__</code></td><td><b>Да</b></td><td>Название плагина в интерфейсе.</td><td><code>"Hello Commands"</code></td></tr>
                <tr><td><code>__description__</code></td><td>Нет</td><td>Описание (поддерживает переносы строк и Markdown-ссылки <code>[текст](url)</code>).</td><td><code>"Быстрые команды в чате"</code></td></tr>
                <tr><td><code>__author__</code></td><td>Нет</td><td>Никнейм или <code>@username</code> автора.</td><td><code>"@yourname"</code></td></tr>
                <tr><td><code>__version__</code></td><td>Нет</td><td>Версия плагина (по умолчанию <code>"1.0"</code>).</td><td><code>"1.0.0"</code></td></tr>
                <tr><td><code>__icon__</code></td><td>Нет</td><td>Иконка из стикерпака Telegram: <code>"КороткоеИмяПака/индекс"</code> (счёт с <code>0</code>).</td><td><code>"exteraPlugins/1"</code></td></tr>
                <tr><td><code>__app_version__</code></td><td>Нет</td><td>Ограничение версии клиента (операторы <code>&gt;=</code>, <code>&lt;=</code>, <code>==</code>, <code>&gt;</code>, <code>&lt;</code>).</td><td><code>"&gt;=13.2.1"</code></td></tr>
                <tr><td><code>__min_version__</code></td><td>Нет</td><td>Минимальная версия клиента <b>без оператора <code>&gt;=</code></b> (парсер подставляет <code>&gt;=</code> сам!). Читается и на ПК.</td><td><code>"13.2.1"</code></td></tr>
                <tr><td><code>__sdk_version__</code></td><td>Нет</td><td>Требуемая версия SDK (актуальная: <code>1.4.6.5</code>).</td><td><code>"&gt;=1.4.6.4"</code></td></tr>
                <tr><td><code>__requirements__</code></td><td>Нет</td><td>Дополнительные библиотеки PyPI для автоматической установки через <code>pip</code>.</td><td><code>["pytz", "humanize"]</code></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="first-plugin">Первый плагин: <code>ping_pong.plugin</code></h2>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "ping_pong"
__name__ = "Ping Pong"
__description__ = "Заменяет .ping на Pong! перед отправкой"
__author__ = "AuuuyDev"
__version__ = "1.0.0"
__sdk_version__ = "&gt;=1.4.6.4"


class PingPongPlugin(BasePlugin):
    def on_plugin_load(self):
        # Подписываемся на все исходящие сообщения
        self.add_on_send_message_hook()
        self.log("PingPong успешно загружен!")

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if not isinstance(text, str):
            return HookResult()

        if text.strip().lower() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)

        return HookResult()</pre>

          <h2 id="how-to-install">Установка и проверка на телефоне</h2>
          <ol>
            <li>Сохрани код в файл <code>ping_pong.plugin</code> и отправь его себе в <b>Избранное</b>.</li>
            <li>Нажми на файл — откроется карточка установки и отчёт анализатора безопасности.</li>
            <li>Нажми <b>Установить</b> и включи переключатель плагина.</li>
            <li>Отправь <code>.ping</code> в любом чате — сообщение улетит как <code>Pong!</code>.</li>
          </ol>

          <div class="callout tip">
            <div class="callout-title">Подсказки в IDE</div>
            Чтобы VS Code или PyCharm знали про <code>base_plugin</code>, <code>ui.settings</code> и <code>client_utils</code>, можно поставить пакет подсказок <code>extera-pysdk-stubs</code> (или открыть папку SDK в репозитории).
          </div>
        `,
      },

      lifecycle: {
        group: "Начало работы",
        title: "Жизненный цикл, потоки и логирование",
        lead: "Как правильно запускать фоновые задачи, обновлять интерфейс, ловить сворачивание приложения и не утекать по памяти.",
        html: `
          <h2 id="baseplugin-lifecycle">Методы жизненного цикла</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, AppEvent


class LifecycleDemo(BasePlugin):
    def on_plugin_load(self):
        # 1. Вызывается при старте / включении плагина
        self.log("Загрузка плагина")
        self.register_cleanup(self._release_resources)

    def on_plugin_unload(self):
        # 2. Вызывается при выключении или перезагрузке
        # Xposed-хуки, Partial Hooks и пункты меню система удалит сама
        self.log("Выгрузка плагина")

    def on_app_event(self, event_type: AppEvent):
        # 3. Реакция на состояние самого приложения
        if event_type == AppEvent.START:
            self.log("Клиент запустился")
        elif event_type == AppEvent.RESUME:
            self.log("Пользователь вернулся на экран")
        elif event_type == AppEvent.PAUSE:
            self.log("Приложение свернулось в фон")
        elif event_type == AppEvent.STOP:
            self.log("Клиент завершается")

    def _release_resources(self):
        self.log("Выполнен callback из register_cleanup")</pre>

          <h2 id="stop-event">Безопасные циклы через <code>self.stop_event</code></h2>
          <p>Никогда не пиши бесконечный <code>while True: time.sleep(5)</code>. Если пользователь выключит плагин, поток продолжит спать и тратить батарею. Используй <code>self.stop_event.wait(...)</code> — при выключении плагина ожидание прерывается моментально.</p>
          <pre data-lang="python">import threading
from base_plugin import BasePlugin


class PollingPlugin(BasePlugin):
    def on_plugin_load(self):
        threading.Thread(target=self._loop, daemon=True).start()

    def _loop(self):
        while not self.stop_event.wait(10):
            # Этот код срабатывает раз в 10 секунд, пока плагин включён
            self.log("Тик фоновой задачи")</pre>

          <h2 id="threading">UI-поток и фоновые очереди</h2>
          <p>В Android интерфейс живёт только в главном потоке, а сеть и файлы должны выполняться в фоне.</p>
          <ul>
            <li><code>run_on_ui_thread(fn, delay=0)</code> (из <code>android_utils</code>) — запуск на главном UI-потоке (<code>delay</code> в миллисекундах).</li>
            <li><code>run_on_queue(fn, queue_name=PLUGINS_QUEUE, delay=0)</code> (из <code>client_utils</code>) — запуск во встроенной фоновой очереди Telegram.</li>
          </ul>

          <div class="table-wrap">
            <table>
              <thead><tr><th>Очередь (<code>client_utils</code>)</th><th>Для чего подходит</th></tr></thead>
              <tbody>
                <tr><td><code>PLUGINS_QUEUE</code></td><td>Универсальная очередь для плагинов (стоит по умолчанию).</td></tr>
                <tr><td><code>EXTERNAL_NETWORK_QUEUE</code></td><td>Внешние HTTP-запросы (<code>requests</code> и т.д.).</td></tr>
                <tr><td><code>GLOBAL_QUEUE</code></td><td>Общие фоновые вычисления клиента.</td></tr>
                <tr><td><code>STAGE_QUEUE</code></td><td>Очередь обработки обновлений Telegram.</td></tr>
                <tr><td><code>SEARCH_QUEUE</code></td><td>Локальный поиск и фильтрация.</td></tr>
                <tr><td><code>CACHE_CLEAR_QUEUE</code></td><td>Очистка временных файлов и кэша.</td></tr>
              </tbody>
            </table>
          </div>

          <pre data-lang="python">import requests
from android_utils import run_on_ui_thread
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from ui.bulletin import BulletinHelper


def check_external_ip():
    def worker():
        try:
            res = requests.get("https://api.ipify.org?format=json", timeout=5)
            ip = res.json().get("ip", "unknown")
            run_on_ui_thread(lambda: BulletinHelper.show_info(f"IP: {ip}"))
        except Exception as e:
            run_on_ui_thread(lambda: BulletinHelper.show_error(f"Ошибка: {e}"))

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)</pre>

          <h2 id="logging">Логирование и дамп объектов</h2>
          <ul>
            <li><code>self.log("текст")</code> — пишет в Logcat с префиксом <code>[plugin_id]</code>.</li>
            <li><code>self.logger</code> — полноценный логгер (<code>debug</code>, <code>info</code>, <code>warning</code>, <code>error</code>, <code>exception</code>) из <code>log_utils</code>.</li>
            <li><code>from android_utils import log</code> — если передать туда словарь, список или Java-объект, функция сама развернёт его поля через <code>dump(...)</code> и аккуратно разобьёт длинный вывод на куски для Logcat.</li>
          </ul>
        `,
      },

      "telegram-hooks": {
        group: "Работа с Telegram",
        title: "Перехват сообщений, запросов и обновлений",
        lead: "Как менять или отменять отправку сообщений, перехватывать TLRPC-запросы к серверу и ловить входящие обновления.",
        html: `
          <h2 id="hook-result">Что возвращают хуки: <code>HookResult</code> и <code>HookStrategy</code></h2>
          <p>Каждый перехватчик в <code>BasePlugin</code> обязан вернуть объект <code>HookResult</code>:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Стратегия</th><th>Поведение</th></tr></thead>
              <tbody>
                <tr><td><code>HookStrategy.DEFAULT</code></td><td>Пропустить событие дальше без изменений.</td></tr>
                <tr><td><code>HookStrategy.MODIFY</code></td><td>Применить ваши правки и передать следующим плагинам в цепочке.</td></tr>
                <tr><td><code>HookStrategy.MODIFY_FINAL</code></td><td>Применить правки и <b>запретить</b> другим плагинам менять это событие.</td></tr>
                <tr><td><code>HookStrategy.CANCEL</code></td><td>Полностью отменить отправку сообщения, сетевой запрос или обработку апдейта.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="send-hook">1. Перехват исходящих сообщений</h2>
          <p>Регистрируется в <code>on_plugin_load()</code> методом <code>self.add_on_send_message_hook(priority=0)</code>. Чем больше число <code>priority</code>, тем раньше вызовется ваш плагин.</p>
          <pre data-lang="python">from java.util import ArrayList
from base_plugin import BasePlugin, HookResult, HookStrategy
from markdown_utils import parse_markdown


class MarkdownCommands(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook(priority=10)

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if not isinstance(text, str):
            return HookResult()

        if text.strip() == ".rules":
            parsed = parse_markdown("**Правило 1:** не спамить! \`[AuuuyGram]\`")
            params.message = parsed.text
            params.entities = ArrayList()
            for ent in parsed.entities:
                params.entities.add(ent.to_tlrpc_object())
            return HookResult(strategy=HookStrategy.MODIFY, params=params)

        if text.strip() == ".drop":
            return HookResult(strategy=HookStrategy.CANCEL)

        return HookResult()</pre>

          <h3 id="send-params">Полезные поля <code>SendMessageParams</code></h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Поле</th><th>Тип</th><th>Назначение</th></tr></thead>
              <tbody>
                <tr><td><code>params.peer</code></td><td><code>int / long</code></td><td>ID чата/пользователя (для групп и каналов отрицательный).</td></tr>
                <tr><td><code>params.message</code></td><td><code>str</code></td><td>Текст обычного сообщения.</td></tr>
                <tr><td><code>params.caption</code></td><td><code>str</code></td><td>Подпись под фото, видео или файлом.</td></tr>
                <tr><td><code>params.entities</code></td><td><code>ArrayList</code></td><td>Форматирование (жирный, ссылки, спойлеры и т.д.).</td></tr>
                <tr><td><code>params.replyToMsg</code></td><td><code>MessageObject</code></td><td>Сообщение, на которое делается ответ.</td></tr>
                <tr><td><code>params.notify</code></td><td><code>bool</code></td><td><code>False</code> — отправить без звука.</td></tr>
                <tr><td><code>params.scheduleDate</code></td><td><code>int</code></td><td>Unix-время отложенной отправки (<code>0</code> — сразу).</td></tr>
                <tr><td><code>params.hasMediaSpoilers</code></td><td><code>bool</code></td><td>Скрыть медиа под спойлер.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="tlrpc-hooks">2. Перехват запросов и обновлений (<code>add_hook</code>)</h2>
          <p>Подписка делается через <code>self.add_hook(name, match_substring=False, priority=0)</code>:</p>
          <ul>
            <li><code>match_substring=False</code> — точное имя класса, например <code>"TL_messages_setTyping"</code> или <code>"TL_updateNewMessage"</code>.</li>
            <li><code>match_substring=True</code> — по подстроке (например, <code>"TL_messages_"</code> поймает все запросы сообщений).</li>
          </ul>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy


class AntiTypingPlugin(BasePlugin):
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
        # Одиночный TLRPC.Update
        return HookResult()

    def on_updates_hook(self, container_name: str, account: int, updates):
        # Пакет обновлений TLRPC.Updates (TL_updates, TL_updateShort и др.)
        return HookResult()</pre>
        `,
      },

      "client-media": {
        group: "Работа с Telegram",
        title: "AccountClient, отправка медиа и редактирование",
        lead: "Как отправлять текст, картинки, документы, видео, редактировать сообщения и работать с несколькими аккаунтами.",
        html: `
          <h2 id="account-client">Мультиаккаунтность и <code>self.client(account)</code></h2>
          <p>Если в клиенте авторизовано 2+ аккаунта, все хуки передают <code>account: int</code>. Чтобы не отправить сообщение не с того аккаунта, передавайте <code>account=account</code> в хелперы <code>client_utils</code> или используйте <code>self.client(account)</code> (возвращает <code>AccountClient</code>):</p>
          <pre data-lang="python"># Внутри on_send_message_hook / on_update_hook / request callback:
client = self.client(account)
client.send_text(peer_id, "**Привет** с нужного аккаунта!", parse_mode="markdown")
mc = client.get_messages_controller()
uc = client.get_user_config()</pre>

          <h2 id="send-helpers">Хелперы отправки из <code>client_utils</code></h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Функция</th><th>Описание</th></tr></thead>
              <tbody>
                <tr><td><code>send_text(peer, text, parse_mode=None, ...)</code></td><td>Отправить текстовое сообщение (<code>parse_mode</code>: <code>"markdown"</code> или <code>"html"</code>).</td></tr>
                <tr><td><code>send_photo(peer, file_path, caption="", high_quality=False, ...)</code></td><td>Отправить фото по пути к файлу.</td></tr>
                <tr><td><code>send_document(peer, file_path, caption="", ...)</code></td><td>Отправить файл как документ.</td></tr>
                <tr><td><code>send_video(peer, file_path, caption="", ...)</code></td><td>Отправить видео (клиент сам прочитает размеры/длительность).</td></tr>
                <tr><td><code>send_audio(peer, file_path, caption="", ...)</code></td><td>Отправить аудиофайл.</td></tr>
                <tr><td><code>edit_message(message_obj, text=None, file_path=None, with_spoiler=False, parse_mode=None)</code></td><td>Отредактировать существующий <code>MessageObject</code>.</td></tr>
                <tr><td><code>send_message(params_dict, parse_mode=None, account=None)</code></td><td>Гибкая отправка с любыми полями <code>SendMessageParams</code>.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="raw-requests">Сырые TLRPC-запросы (<code>send_request</code>)</h2>
          <pre data-lang="python">from org.telegram.tgnet import TLRPC
from client_utils import send_request
from ui.bulletin import BulletinHelper


def load_my_profile(account=None):
    req = TLRPC.TL_users_getFullUser()
    req.id = TLRPC.TL_inputUserSelf()

    def on_result(response, error):
        if error:
            BulletinHelper.show_error(f"RPC ошибка {error.code}: {error.text}")
            return
        BulletinHelper.show_success("Профиль загружен!")

    send_request(req, on_result, account=account)</pre>

          <h2 id="controllers">Контроллеры и NotificationCenter</h2>
          <p>В <code>client_utils</code> и на <code>AccountClient</code> доступны все основные контроллеры: <code>get_messages_controller()</code>, <code>get_contacts_controller()</code>, <code>get_connections_manager()</code>, <code>get_messages_storage()</code>, <code>get_user_config()</code>, <code>get_notification_center()</code>, а также глобальный <code>get_last_fragment()</code> (текущий экран UI).</p>
        `,
      },

      "settings-ui": {
        group: "Интерфейс и меню",
        title: "Экран настроек (ui.settings)",
        lead: "Создавай полноценные экраны настроек в стиле Telegram за пару десятков строк на Python.",
        html: `
          <h2 id="create-settings">Метод <code>create_settings(self)</code></h2>
          <p>Если твой класс реализует <code>create_settings(self)</code>, напротив плагина в списке сразу появляется шестерёнка настроек.</p>
          <pre data-lang="python">from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper


class SettingsDemoPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header(text="Основные параметры"),
            Switch(
                key="enabled",
                text="Активировать плагин",
                default=True,
                subtext="Включает обработку команд в чатах",
                icon="msg_settings",
                on_change=lambda v: BulletinHelper.show_info("Вкл" if v else "Выкл"),
            ),
            Selector(
                key="mode",
                text="Режим уведомлений",
                default=0,
                items=["Без звука", "Bulletin", "Подробный лог"],
            ),
            Input(
                key="prefix",
                text="Префикс команд",
                default=".",
                subtext="Например . или !",
            ),
            Divider(text="Все изменения автоматически сохраняются на устройстве."),
            Header(text="Дополнительно"),
            EditText(
                key="signature",
                hint="Подпись для сообщений...",
                default="",
                multiline=True,
                max_length=256,
            ),
            Text(
                text="Вложенная страница",
                subtext="Открывает дополнительный экран настроек",
                accent=True,
                create_sub_fragment=lambda: [
                    Header(text="Подэкран"),
                    Switch(key="debug_mode", text="Отладочный режим", default=False),
                ],
            ),
            Text(
                text="Сбросить настройки",
                red=True,
                icon="msg_delete",
                on_click=self._reset,
            ),
        ]

    def _reset(self, _view):
        self.set_setting("prefix", ".", reload_settings=True)
        BulletinHelper.show_success("Сброшено к значениям по умолчанию")</pre>

          <h2 id="widgets-ref">Все виджеты <code>ui.settings</code></h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Виджет</th><th>Параметры</th><th>Что отображает</th></tr></thead>
              <tbody>
                <tr><td><code>Header(text)</code></td><td><code>text</code></td><td>Заголовок группы настроек.</td></tr>
                <tr><td><code>Switch(key, text, default, ...)</code></td><td><code>subtext</code>, <code>icon</code>, <code>on_change(bool)</code>, <code>on_long_click</code>, <code>link_alias</code></td><td>Переключатель (хранит <code>bool</code>).</td></tr>
                <tr><td><code>Selector(key, text, default, items, ...)</code></td><td><code>items: List[str]</code>, <code>icon</code>, <code>on_change(int)</code></td><td>Выбор пункта из списка (хранит индекс с <code>0</code>).</td></tr>
                <tr><td><code>Input(key, text, default="", ...)</code></td><td><code>subtext</code>, <code>icon</code>, <code>on_change(str)</code></td><td>Строка, открывающая окно ввода текста.</td></tr>
                <tr><td><code>EditText(key, hint, default="", ...)</code></td><td><code>multiline</code>, <code>max_length</code>, <code>mask</code>, <code>on_change(str)</code></td><td>Поле ввода прямо внутри списка.</td></tr>
                <tr><td><code>Text(text, ...)</code></td><td><code>subtext</code>, <code>icon</code>, <code>accent</code>, <code>red</code>, <code>on_click</code>, <code>create_sub_fragment</code></td><td>Кнопка действия или вход во вложенный экран.</td></tr>
                <tr><td><code>Divider(text=None)</code></td><td><code>text</code></td><td>Разделитель или пояснительная подпись снизу.</td></tr>
                <tr><td><code>Custom(...)</code></td><td><code>item</code>, <code>view</code>, <code>factory</code>, <code>factory_args</code></td><td>Любой свой Android <code>View</code> или <code>UItem</code>.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="settings-storage">Чтение, запись и экспорт настроек</h2>
          <ul>
            <li><code>self.get_setting(key, default=None)</code> — получить значение.</li>
            <li><code>self.set_setting(key, value, reload_settings=False)</code> — сохранить значение; если <code>reload_settings=True</code>, открытый экран настроек сразу обновится.</li>
            <li><code>self.export_settings()</code> / <code>self.import_settings(dict, reload_settings=True)</code> — экспорт и импорт всех настроек плагина целиком.</li>
          </ul>
        `,
      },

      "menus-dialogs": {
        group: "Интерфейс и меню",
        title: "Пункты меню, уведомления и диалоги",
        lead: "Добавляй кнопки в контекстное меню сообщений, чаты, профили, а также показывай красивые тосты и диалоговые окна.",
        html: `
          <h2 id="menu-types">Куда можно добавить пункт меню (<code>MenuItemType</code>)</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Константа</th><th>Где появляется кнопка</th></tr></thead>
              <tbody>
                <tr><td><code>MenuItemType.MESSAGE_CONTEXT_MENU</code></td><td>Всплывающее меню при тапе по сообщению в чате.</td></tr>
                <tr><td><code>MenuItemType.CHAT_ACTION_MENU</code></td><td>Меню «⋮» в правом верхнем углу открытого чата.</td></tr>
                <tr><td><code>MenuItemType.PROFILE_ACTION_MENU</code></td><td>Меню «⋮» на экране профиля пользователя или группы/канала.</td></tr>
                <tr><td><code>MenuItemType.MAIN_MENU</code></td><td>Меню «⋮» на главном экране со списком чатов.</td></tr>
                <tr><td><code>MenuItemType.DRAWER_MENU</code></td><td>Боковая навигационная шторка слева.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="menu-context">Что приходит в словарь <code>context</code></h2>
          <p>В <code>on_click(context)</code> (и <code>on_long_click(context)</code>) передаётся словарь, собранный <code>MenuContextBuilder</code>:</p>
          <ul>
            <li><code>account</code> (<code>int</code>) — текущий аккаунт</li>
            <li><code>fragment</code> — активный <code>BaseFragment</code>, <code>context</code> — Android <code>Context</code></li>
            <li><code>dialog_id</code> (<code>int</code>) — ID диалога</li>
            <li><code>message</code> (<code>MessageObject</code>) и <code>groupedMessages</code> (для альбомов)</li>
            <li><code>user</code>, <code>userId</code>, <code>userFull</code> — данные собеседника</li>
            <li><code>chat</code>, <code>chatId</code>, <code>chatFull</code> — данные группы/канала</li>
            <li><code>botInfo</code>, <code>encryptedChat</code> — если применимо</li>
          </ul>

          <pre data-lang="python">from base_plugin import BasePlugin, MenuItemData, MenuItemType
from android_utils import copy_to_clipboard
from ui.bulletin import BulletinHelper


class MessageInspector(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(
            MenuItemData(
                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
                text="Скопировать ID сообщения",
                icon="msg_copy",
                # Необязательное условие MVEL: например, показывать только если есть текст
                condition="message != null",
                on_click=self._on_copy,
            )
        )

    def _on_copy(self, context: dict):
        msg = context.get("message")
        if msg is None:
            BulletinHelper.show_error("Сообщение не выбрано")
            return
        copy_to_clipboard(str(msg.getId()))</pre>

          <h2 id="bulletins">Уведомления внизу экрана (<code>BulletinHelper</code>)</h2>
          <pre data-lang="python">from org.telegram.messenger import R
from ui.bulletin import BulletinHelper

BulletinHelper.show_info("Обычная подсказка")
BulletinHelper.show_success("Успешно сохранено!")
BulletinHelper.show_error("Что-то пошло не так")
BulletinHelper.show_copied_to_clipboard()

BulletinHelper.show_with_button(
    text="Отчёт готов",
    icon_res_id=R.raw.info,
    button_text="Показать",
    on_click=lambda: BulletinHelper.show_info("Открыто!"),
)</pre>

          <h2 id="alerts">Диалоговые окна (<code>AlertDialogBuilder</code>)</h2>
          <pre data-lang="python">from android_utils import run_on_ui_thread
from client_utils import get_last_fragment
from ui.alert import AlertDialogBuilder


def show_confirm():
    def _build():
        frag = get_last_fragment()
        if not frag or not frag.getParentActivity():
            return
        AlertDialogBuilder(frag.getParentActivity()) \\
            .set_title("Очистка кэша") \\
            .set_message("Удалить сохранённые данные плагина?") \\
            .set_positive_button("Удалить", lambda dlg, which: dlg.dismiss()) \\
            .set_negative_button("Отмена", lambda dlg, which: dlg.dismiss()) \\
            .make_button_red(AlertDialogBuilder.BUTTON_POSITIVE) \\
            .show()

    run_on_ui_thread(_build)</pre>
        `,
      },

      "xposed-partial": {
        group: "Продвинутое",
        title: "Xposed и Partial Hooks",
        lead: "Если стандартных хуков не хватает, можно вмешиваться в любые Java/Kotlin-методы или отдельные инструкции внутри них.",
        html: `
          <h2 id="hook-utils">Рефлексия и поиск классов (<code>hook_utils</code>)</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Функция</th><th>Что делает</th></tr></thead>
              <tbody>
                <tr><td><code>find_class(name)</code></td><td>Находит класс по полному имени (вложенные классы через <code>$</code>, напр. <code>"org.telegram.tgnet.TLRPC$User"</code>).</td></tr>
                <tr><td><code>get_method(clazz, name, *param_types)</code></td><td>Ищет метод в классе/родителях и открывает доступ (<code>setAccessible(True)</code>).</td></tr>
                <tr><td><code>get_constructor(clazz, *param_types)</code></td><td>Ищет конструктор по типам аргументов.</td></tr>
                <tr><td><code>get_field(clazz, field_name)</code></td><td>Находит объект <code>Field</code>.</td></tr>
                <tr><td><code>get_private_field(obj, name)</code> / <code>set_private_field(obj, name, val)</code></td><td>Читает или меняет приватное поле объекта.</td></tr>
                <tr><td><code>get_static_private_field(clazz, name)</code> / <code>set_static_private_field(...)</code></td><td>Читает или меняет статическое поле класса.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="xposed">Полные Xposed-хуки</h2>
          <p><code>BasePlugin</code> даёт три метода: <code>hook_method(...)</code>, <code>hook_all_methods(...)</code> и <code>hook_all_constructors(...)</code>. Можно передать либо <code>before=</code> / <code>after=</code>, либо наследника <code>MethodHook</code> / <code>MethodReplacement</code>.</p>
          <pre data-lang="python">from base_plugin import BasePlugin, MethodHook, HookFilter, hook_filters
from hook_utils import get_method


class AppNameHook(MethodHook):
    @hook_filters(HookFilter.ResultNotNull)
    def after_hooked_method(self, param):
        # Вызовется только если результат оригинала != null (фильтр работает в Java!)
        param.setResult(f"{param.getResult()} ✦")


class TitlePlugin(BasePlugin):
    def on_plugin_load(self):
        m = get_method("org.telegram.messenger.BuildVars", "getAppName")
        if m:
            self.hook_method(m, AppNameHook())</pre>

          <h2 id="partial-hooks">Partial Hooks (SDK &gt;= 1.4.6.4)</h2>
          <p>Точечно перехватывают одну инструкцию внутри Java-метода, не заменяя весь метод. В колбэк приходит объект <code>chain</code> (<code>PartialChain</code>):</p>
          <ul>
            <li><code>chain.this_object</code> — объект-владелец вызываемого метода или поля</li>
            <li><code>chain.caller</code> — <code>this</code> внешнего метода (где происходит вызов)</li>
            <li><code>chain.args</code> / <code>chain.arg(i)</code> — аргументы операции</li>
            <li><code>chain.proceed()</code> или <code>chain.proceed(*new_args)</code> — выполнить оригинальную инструкцию</li>
          </ul>
          <pre data-lang="python">from base_plugin import BasePlugin
from hook_utils import get_field, get_method


class PartialDemo(BasePlugin):
    def on_plugin_load(self):
        user = "org.telegram.tgnet.TLRPC$User"
        locale = "org.telegram.messenger.LocaleController"

        # 1. Перехват вызова getUserName ТОЛЬКО внутри DialogCell.buildLayout
        self.hook_call_site(
            get_method("org.telegram.ui.Cells.DialogCell", "buildLayout"),
            get_method("org.telegram.messenger.UserObject", "getUserName", user),
            lambda chain: ("✦ " + n) if (n := chain.proceed()) is not None else None,
        )

        # 2. Замена строковой константы "K" -> "к" в formatShortNumber
        self.hook_string_constant(
            get_method(locale, "formatShortNumber", "int", "int[]"),
            "K",
            lambda chain: "к",
        )

        # 3. Перехват чтения поля TLRPC$Message.views внутри measureTime
        self.hook_field_read(
            get_method("org.telegram.ui.Cells.ChatMessageCell", "measureTime", "org.telegram.messenger.MessageObject"),
            get_field("org.telegram.tgnet.TLRPC$Message", "views"),
            lambda chain: min(chain.proceed() * 10, 2_000_000_000),
        )</pre>
        `,
      },

      "files-intents": {
        group: "Продвинутое",
        title: "Файлы и Intents (глубокие ссылки)",
        lead: "Чтение/запись в каталогах Telegram, свои обработчики расширений файлов и перехват ссылок tg:// / https://.",
        html: `
          <h2 id="file-utils">Директории и файлы (<code>file_utils</code>)</h2>
          <ul>
            <li><code>get_plugins_dir()</code> — папка с установленными плагинами</li>
            <li><code>get_cache_dir()</code>, <code>get_files_dir()</code>, <code>get_images_dir()</code>, <code>get_videos_dir()</code>, <code>get_audios_dir()</code>, <code>get_documents_dir()</code></li>
            <li><code>read_file(path)</code>, <code>write_file(path, text)</code>, <code>read_file_bytes(path)</code>, <code>write_file_bytes(path, data)</code>, <code>delete_file(path)</code>, <code>ensure_dir_exists(dir)</code>, <code>list_dir(...)</code></li>
          </ul>

          <h2 id="file-hooks">Свой обработчик нажатия на файл (<code>add_file_hook</code>)</h2>
          <p>Можно зарегистрировать реакцию на нажатие в чате по файлу с нужным расширением (например, <code>.json</code> или <code>.auuuy</code>):</p>
          <pre data-lang="python">from base_plugin import BasePlugin
from file_utils import FilesController
from ui.bulletin import BulletinHelper


class JsonPreviewPlugin(BasePlugin):
    def on_plugin_load(self):
        info = FilesController.FileInfo(
            ext=".json",
            on_click=self._on_json_click,
        )
        self.add_file_hook(info)

    def _on_json_click(self, args: FilesController.OnClickArgs):
        BulletinHelper.show_info(f"Открыт файл: {args.file_name}")</pre>

          <h2 id="intents">Перехват ссылок и Intent-ов (<code>add_intent_hook</code>)</h2>
          <p>Через <code>IntentsManager.HandlerInfo</code> плагин может поймать открытие ссылки вида <code>tg://...</code> или <code>https://...</code> до того, как её обработает клиент (<code>IntentHookType.BEFORE</code>), или после (<code>IntentHookType.AFTER</code>):</p>
          <pre data-lang="python">from base_plugin import BasePlugin, IntentHookType
from intents import IntentsManager
from ui.bulletin import BulletinHelper


class DeepLinkPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_intent_hook(
            IntentsManager.HandlerInfo(
                callback=self._on_link,
                scheme="tg",
                host="myplugin",
            ),
            IntentHookType.BEFORE,
        )

    def _on_link(self, intent_ctx):
        BulletinHelper.show_success("Сработала ссылка tg://myplugin!")
        return True  # отменить стандартную обработку</pre>
        `,
      },

      "security-perf": {
        group: "Продвинутое",
        title: "Библиотеки pip, безопасность и батарея",
        lead: "Что уже встроено в клиент, как проверяется безопасность кода и как писать плагины так, чтобы телефон не грелся.",
        html: `
          <h2 id="pip-packages">Встроенные Python-библиотеки</h2>
          <p>В <code>full</code>-сборку APK уже зашиты следующие пакеты (их можно сразу писать в <code>import</code> без <code>__requirements__</code>):</p>
          <ul>
            <li><code>requests</code> — HTTP/REST запросы</li>
            <li><code>beautifulsoup4</code> и <code>lxml</code> — разбор HTML и XML</li>
            <li><code>pillow</code> (<code>PIL</code>) — обработка и генерация картинок</li>
            <li><code>PyYAML</code> — чтение и запись YAML</li>
            <li><code>packaging</code> — работа с версиями</li>
            <li><code>debugpy</code> — удалённая отладка</li>
          </ul>
          <p>Сторонние pure-Python библиотеки можно указать в <code>__requirements__ = ["humanize"]</code> — установщик докачает их через встроенный <code>pip</code>.</p>

          <h2 id="security">Plugin Analyzer, Watchdog и Safe Mode</h2>
          <ul>
            <li><b>Plugin Analyzer</b> перед установкой проверяет AST кода: видит доступ к сети, файлам, рефлексии, Xposed и опасным функциям (<code>eval</code>, <code>exec</code>, <code>compile</code>, <code>ctypes</code>). Не используйте обфускацию — чистый код вызывает доверие.</li>
            <li><b>PluginsWatchdog</b> следит, не завис ли плагин при выполнении.</li>
            <li><b>Safe Mode</b> включается при падении клиента из-за плагинов: временно блокирует загрузку всех плагинов, чтобы приложение открылось и проблемный плагин можно было выключить.</li>
          </ul>

          <h2 id="battery">Чеклист оптимизации: чтобы телефон не грелся</h2>
          <div class="callout tip">
            <div class="callout-title">5 главных правил производительности</div>
            <ol style="margin-bottom:0">
              <li><b>Никакой сети и диска на UI-потоке</b> и внутри <code>on_send_message_hook</code> — выноси работу в <code>run_on_queue(..., EXTERNAL_NETWORK_QUEUE)</code>.</li>
              <li><b>Осторожно с горячими методами отрисовки</b> (<code>DialogCell</code>, <code>ChatMessageCell</code>, <code>onDraw</code>): обязательно ставь Java-фильтры <code>@hook_filters(...)</code> и кэшируй вычисления.</li>
              <li><b>Кэшируй <code>get_method</code> и <code>get_field</code> один раз</b> в <code>on_plugin_load()</code>, а не при каждом вызове хука.</li>
              <li><b>Ставь фоновые задачи на паузу</b> в <code>AppEvent.PAUSE</code> и проверяй <code>self.stop_event.wait(...)</code>.</li>
              <li><b>Не держи в памяти старые <code>View</code> и <code>Activity</code></b> — бери текущий экран через <code>get_last_fragment()</code>.</li>
            </ol>
          </div>
        `,
      },

      generator: {
        group: "Инструменты",
        title: "Интерактивный генератор .plugin",
        lead: "Собери заготовку плагина с нужными импортами, метаданными и методами, и сразу скачай готовый .plugin файл.",
        isGenerator: true,
        html: "",
      },
    },

    en: {
      overview: {
        group: "Getting Started",
        title: "AuuuyGram Plugins Documentation",
        lead: "Build Python 3.11 extensions directly inside the Telegram client: chat commands, custom menu buttons, native settings UI, network hooks, and bytecode-level patches.",
        html: `
          <div class="hero-box">
            <span class="hero-badge">Python 3.11 • Chaquopy • SDK 1.4.6.5</span>
            <p>Plugins run on the embedded exteraGram SDK inside the Android <code>full</code> build. Write a single UTF-8 <code>.plugin</code> script, send it to Saved Messages, and install it on-device without rebuilding the APK.</p>
            <div class="hero-actions">
              <a class="btn primary" href="#getting-started">Quick Start →</a>
              <a class="btn" href="#generator">Open .plugin Generator</a>
              <a class="btn" href="https://github.com/itsyarikss/auuuygram-plugin-docs/tree/main/examples" target="_blank" rel="noopener">Examples on GitHub</a>
            </div>
          </div>

          <h2 id="what-plugins-can-do">Capabilities</h2>
          <div class="card-grid">
            <a class="feature-card" href="#telegram-hooks">
              <div class="feature-card-title">Chat Commands & Hooks</div>
              <p>Intercept outgoing messages, apply Markdown entities, cancel <code>setTyping</code>, or inspect TLRPC responses and updates.</p>
            </a>
            <a class="feature-card" href="#settings-ui">
              <div class="feature-card-title">Native Settings UI</div>
              <p>Declarative screens using <code>Switch</code>, <code>Selector</code>, <code>Input</code>, <code>EditText</code>, <code>Text</code>, and nested sub-pages.</p>
            </a>
            <a class="feature-card" href="#menus-dialogs">
              <div class="feature-card-title">Menus, Bulletins & Alerts</div>
              <p>Inject actions into message context menus, chat headers, profile bars, main menu, and drawer.</p>
            </a>
            <a class="feature-card" href="#xposed-partial">
              <div class="feature-card-title">Xposed & Partial Hooks</div>
              <p>Hook Java/Kotlin methods, specific call sites, field reads/writes, string literals, and return instructions.</p>
            </a>
          </div>

          <h2 id="android-vs-pc">Android vs Desktop</h2>
          <div class="callout warn">
            <div class="callout-title">Platform Support</div>
            <p>Full Python execution works <b>only on Android</b> (<code>full</code> flavor, Python 3.11, SDK <code>1.4.6.5</code>).</p>
            <p style="margin-bottom:0">Desktop (<code>AuuuyGram.exe</code>) only renders an informational preview card for <code>.plugin</code> attachments in chat and does not execute plugins.</p>
          </div>
        `,
      },

      "getting-started": {
        group: "Getting Started",
        title: "Quick Start & .plugin Format",
        lead: "Everything you need to create, install, and test your first plugin.",
        html: `
          <h2 id="metadata">Metadata Headers</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Header</th><th>Required</th><th>Description</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td><code>__id__</code></td><td><b>Yes</b></td><td>Unique ID matching <code>^[a-zA-Z][a-zA-Z0-9_-]{1,31}$</code>.</td><td><code>"hello_commands"</code></td></tr>
                <tr><td><code>__name__</code></td><td><b>Yes</b></td><td>Human-readable plugin name.</td><td><code>"Hello Commands"</code></td></tr>
                <tr><td><code>__description__</code></td><td>No</td><td>Plugin description (supports Markdown links).</td><td><code>"Quick chat commands"</code></td></tr>
                <tr><td><code>__author__</code></td><td>No</td><td>Author name or <code>@username</code>.</td><td><code>"@yourname"</code></td></tr>
                <tr><td><code>__version__</code></td><td>No</td><td>Version string (defaults to <code>"1.0"</code>).</td><td><code>"1.0.0"</code></td></tr>
                <tr><td><code>__icon__</code></td><td>No</td><td>Sticker icon in <code>"PackShortName/index"</code> format (<code>0</code>-based).</td><td><code>"exteraPlugins/1"</code></td></tr>
                <tr><td><code>__app_version__</code></td><td>No</td><td>Client version constraint (requires operator: <code>&gt;=</code>, <code>&lt;=</code>, <code>==</code>, <code>&gt;</code>, <code>&lt;</code>).</td><td><code>"&gt;=13.2.1"</code></td></tr>
                <tr><td><code>__min_version__</code></td><td>No</td><td>Minimum version <b>without <code>&gt;=</code></b> (the parser prepends <code>&gt;=</code> automatically). Also read by Desktop.</td><td><code>"13.2.1"</code></td></tr>
                <tr><td><code>__sdk_version__</code></td><td>No</td><td>Required SDK version (current: <code>1.4.6.5</code>).</td><td><code>"&gt;=1.4.6.4"</code></td></tr>
                <tr><td><code>__requirements__</code></td><td>No</td><td>Extra PyPI packages installed via <code>pip</code>.</td><td><code>["pytz"]</code></td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="first-plugin">Hello World: <code>ping_pong.plugin</code></h2>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy

__id__ = "ping_pong"
__name__ = "Ping Pong"
__description__ = "Replaces .ping with Pong!"
__author__ = "AuuuyDev"
__version__ = "1.0.0"
__sdk_version__ = "&gt;=1.4.6.4"


class PingPongPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook()

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if not isinstance(text, str):
            return HookResult()
        if text.strip().lower() == ".ping":
            params.message = "Pong!"
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>
        `,
      },

      lifecycle: {
        group: "Getting Started",
        title: "Lifecycle, Threading & Logging",
        lead: "Manage plugin startup, shutdown, background DispatchQueues, UI thread calls, and logs.",
        html: `
          <h2 id="baseplugin-lifecycle"><code>BasePlugin</code> Lifecycle & <code>AppEvent</code></h2>
          <pre data-lang="python">import threading
from base_plugin import BasePlugin, AppEvent


class WorkerPlugin(BasePlugin):
    def on_plugin_load(self):
        self.register_cleanup(lambda: self.log("Cleanup callback"))
        threading.Thread(target=self._loop, daemon=True).start()

    def _loop(self):
        while not self.stop_event.wait(10):
            # Exits immediately once plugin is disabled
            self.log("Background tick")

    def on_app_event(self, event_type: AppEvent):
        # AppEvent.START, AppEvent.RESUME, AppEvent.PAUSE, AppEvent.STOP
        if event_type == AppEvent.PAUSE:
            self.log("Moved to background")</pre>

          <h2 id="threading">UI Thread vs DispatchQueues</h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Helper / Queue</th><th>Purpose</th></tr></thead>
              <tbody>
                <tr><td><code>run_on_ui_thread(fn, delay=0)</code></td><td>Run UI/View/Dialog code on the Android main thread.</td></tr>
                <tr><td><code>PLUGINS_QUEUE</code></td><td>Default background queue for <code>run_on_queue(...)</code>.</td></tr>
                <tr><td><code>EXTERNAL_NETWORK_QUEUE</code></td><td>Dedicated queue for HTTP/network calls.</td></tr>
                <tr><td><code>GLOBAL_QUEUE</code> / <code>STAGE_QUEUE</code> / <code>SEARCH_QUEUE</code> / <code>CACHE_CLEAR_QUEUE</code></td><td>Built-in Telegram background queues.</td></tr>
              </tbody>
            </table>
          </div>
          <pre data-lang="python">import requests
from android_utils import run_on_ui_thread, log
from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE
from ui.bulletin import BulletinHelper


def fetch_ip():
    def worker():
        r = requests.get("https://api.ipify.org?format=json", timeout=5)
        log({"ip_response": r.json()})
        run_on_ui_thread(lambda: BulletinHelper.show_info(r.json().get("ip", "?")))

    run_on_queue(worker, queue_name=EXTERNAL_NETWORK_QUEUE)</pre>
        `,
      },

      "telegram-hooks": {
        group: "Core Telegram SDK",
        title: "Message, Request & Update Hooks",
        lead: "Intercept and transform outgoing messages, TLRPC requests, responses, and incoming updates.",
        html: `
          <h2 id="hook-result"><code>HookResult</code> & <code>HookStrategy</code></h2>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Strategy</th><th>Effect</th></tr></thead>
              <tbody>
                <tr><td><code>HookStrategy.DEFAULT</code></td><td>Pass through unmodified.</td></tr>
                <tr><td><code>HookStrategy.MODIFY</code></td><td>Apply changes and pass to subsequent plugins.</td></tr>
                <tr><td><code>HookStrategy.MODIFY_FINAL</code></td><td>Apply changes and stop further plugin hooks for this event.</td></tr>
                <tr><td><code>HookStrategy.CANCEL</code></td><td>Cancel sending, network request dispatch, or update handling.</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="send-hook">Outgoing Messages & <code>parse_markdown</code></h2>
          <pre data-lang="python">from java.util import ArrayList
from base_plugin import BasePlugin, HookResult, HookStrategy
from markdown_utils import parse_markdown


class RichCommandsPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_on_send_message_hook(priority=10)

    def on_send_message_hook(self, account: int, params):
        text = getattr(params, "message", None)
        if isinstance(text, str) and text.strip() == ".rules":
            parsed = parse_markdown("**Bold** and \`monospace\` [link](https://telegram.org)")
            params.message = parsed.text
            params.entities = ArrayList()
            for ent in parsed.entities:
                params.entities.add(ent.to_tlrpc_object())
            return HookResult(strategy=HookStrategy.MODIFY, params=params)
        return HookResult()</pre>

          <h2 id="tlrpc-hooks">TLRPC Request & Update Hooks</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, HookResult, HookStrategy


class PrivacyHooksPlugin(BasePlugin):
    def on_plugin_load(self):
        self.add_hook("TL_messages_setTyping")
        self.add_hook("TL_updateUserStatus")

    def pre_request_hook(self, request_name: str, account: int, request):
        if request_name == "TL_messages_setTyping":
            return HookResult(strategy=HookStrategy.CANCEL)
        return HookResult()</pre>
        `,
      },

      "client-media": {
        group: "Core Telegram SDK",
        title: "AccountClient, Media & Editing",
        lead: "Send text, photos, videos, documents, edit messages, and dispatch raw TLRPC requests safely across multiple accounts.",
        html: `
          <h2 id="account-client"><code>AccountClient</code> & Helpers</h2>
          <p>Use <code>self.client(account)</code> inside hooks or pass <code>account=...</code> to <code>client_utils</code> functions:</p>
          <ul>
            <li><code>send_text(peer, text, parse_mode=None, ...)</code></li>
            <li><code>send_photo(peer, file_path, caption="", high_quality=False, ...)</code></li>
            <li><code>send_document(peer, file_path, caption="", ...)</code></li>
            <li><code>send_video(peer, file_path, caption="", ...)</code> / <code>send_audio(peer, file_path, ...)</code></li>
            <li><code>edit_message(message_obj, text=None, file_path=None, with_spoiler=False, parse_mode=None)</code></li>
            <li><code>send_request(tl_request, callback, account=None)</code></li>
          </ul>
          <pre data-lang="python">from org.telegram.tgnet import TLRPC
from client_utils import send_request
from ui.bulletin import BulletinHelper


def fetch_self(account=None):
    req = TLRPC.TL_users_getFullUser()
    req.id = TLRPC.TL_inputUserSelf()
    send_request(
        req,
        lambda res, err: BulletinHelper.show_error(err.text) if err else BulletinHelper.show_success("OK"),
        account=account,
    )</pre>
        `,
      },

      "settings-ui": {
        group: "UI & Interaction",
        title: "Settings Screen (ui.settings)",
        lead: "Declarative native Telegram settings pages with automatic persistence.",
        html: `
          <h2 id="create-settings">Example <code>create_settings(self)</code></h2>
          <pre data-lang="python">from base_plugin import BasePlugin
from ui.settings import Header, Switch, Selector, Input, EditText, Text, Divider
from ui.bulletin import BulletinHelper


class SettingsDemoPlugin(BasePlugin):
    def create_settings(self):
        return [
            Header(text="General"),
            Switch(key="enabled", text="Enable plugin", default=True),
            Selector(key="mode", text="Mode", default=0, items=["Silent", "Toast"]),
            Input(key="prefix", text="Prefix", default="."),
            EditText(key="note", hint="Multi-line note...", multiline=True),
            Divider(text="Persisted automatically in SharedPreferences."),
            Text(
                text="Sub-page",
                accent=True,
                create_sub_fragment=lambda: [
                    Header(text="Nested"),
                    Switch(key="verbose", text="Verbose logs", default=False),
                ],
            ),
            Text(
                text="Reset defaults",
                red=True,
                on_click=lambda _v: (
                    self.set_setting("prefix", ".", reload_settings=True),
                    BulletinHelper.show_success("Reset complete"),
                ),
            ),
        ]</pre>
          <p>Persistence API: <code>self.get_setting(key, default)</code>, <code>self.set_setting(key, val, reload_settings=False)</code>, <code>self.export_settings()</code>, <code>self.import_settings(data, reload_settings=True)</code>.</p>
        `,
      },

      "menus-dialogs": {
        group: "UI & Interaction",
        title: "Menu Items, Bulletins & Dialogs",
        lead: "Inject actions into Telegram menus and show native bottom bulletins or alert dialogs.",
        html: `
          <h2 id="menu-types"><code>MenuItemType</code> & <code>context</code></h2>
          <p>Available targets: <code>MESSAGE_CONTEXT_MENU</code>, <code>CHAT_ACTION_MENU</code>, <code>PROFILE_ACTION_MENU</code>, <code>MAIN_MENU</code>, <code>DRAWER_MENU</code>.</p>
          <p>Callback <code>on_click(context)</code> receives: <code>account</code>, <code>fragment</code>, <code>context</code>, <code>dialog_id</code>, <code>message</code>, <code>groupedMessages</code>, <code>user</code>, <code>userId</code>, <code>chat</code>, <code>chatId</code>, <code>botInfo</code>.</p>
          <pre data-lang="python">from base_plugin import BasePlugin, MenuItemData, MenuItemType
from android_utils import copy_to_clipboard, run_on_ui_thread
from client_utils import get_last_fragment
from ui.alert import AlertDialogBuilder


class MenuAndAlertDemo(BasePlugin):
    def on_plugin_load(self):
        self.add_menu_item(
            MenuItemData(
                menu_type=MenuItemType.MESSAGE_CONTEXT_MENU,
                text="Copy Message ID",
                icon="msg_copy",
                on_click=lambda ctx: copy_to_clipboard(str(ctx["message"].getId())) if ctx.get("message") else None,
            )
        )

    def show_dialog(self):
        def _show():
            frag = get_last_fragment()
            if frag and frag.getParentActivity():
                AlertDialogBuilder(frag.getParentActivity()) \\
                    .set_title("Confirm") \\
                    .set_message("Proceed with action?") \\
                    .set_positive_button("OK", lambda d, w: d.dismiss()) \\
                    .set_negative_button("Cancel", lambda d, w: d.dismiss()) \\
                    .show()

        run_on_ui_thread(_show)</pre>
        `,
      },

      "xposed-partial": {
        group: "Advanced",
        title: "Xposed Hooks & Partial Hooks",
        lead: "Hook whole Java/Kotlin methods or surgical bytecode instructions inside a method.",
        html: `
          <h2 id="hook-utils">Reflection Helpers (<code>hook_utils</code>)</h2>
          <p><code>find_class(name)</code>, <code>get_method(clazz, name, *param_types)</code>, <code>get_constructor(clazz, *param_types)</code>, <code>get_field(clazz, name)</code>, <code>get_private_field</code>, <code>set_private_field</code>, <code>get_static_private_field</code>, <code>set_static_private_field</code>.</p>
          <h2 id="partial-hooks">Xposed & Partial Hooks (SDK &gt;= 1.4.6.4)</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, MethodHook, HookFilter, hook_filters
from hook_utils import get_method


class FilteredHook(MethodHook):
    @hook_filters(HookFilter.ArgumentNotNull(0), HookFilter.ResultIsTrue)
    def after_hooked_method(self, param):
        pass


class HooksDemo(BasePlugin):
    def on_plugin_load(self):
        self.hook_call_site(
            get_method("org.telegram.ui.Cells.DialogCell", "buildLayout"),
            get_method("org.telegram.messenger.UserObject", "getUserName", "org.telegram.tgnet.TLRPC$User"),
            lambda chain: ("✦ " + res) if (res := chain.proceed()) is not None else None,
        )</pre>
          <p>Partial hooks available on <code>BasePlugin</code>: <code>hook_call_site</code>, <code>hook_field_read</code>, <code>hook_field_write</code>, <code>hook_string_constant</code>, <code>hook_return_value</code>.</p>
        `,
      },

      "files-intents": {
        group: "Advanced",
        title: "Files Controller & Intents Manager",
        lead: "Manage plugin directories, custom file extension handlers, and tg:// / https:// deep link hooks.",
        html: `
          <h2 id="file-hooks">Custom File Extension Handlers</h2>
          <pre data-lang="python">from base_plugin import BasePlugin, IntentHookType
from file_utils import FilesController, get_plugins_dir
from intents import IntentsManager
from ui.bulletin import BulletinHelper


class FilesAndLinksPlugin(BasePlugin):
    def on_plugin_load(self):
        self.log(f"Plugins dir: {get_plugins_dir()}")
        self.add_file_hook(
            FilesController.FileInfo(
                ext=".json",
                on_click=lambda args: BulletinHelper.show_info(args.file_name),
            )
        )
        self.add_intent_hook(
            IntentsManager.HandlerInfo(
                callback=lambda ctx: True,
                scheme="tg",
                host="myplugin",
            ),
            IntentHookType.BEFORE,
        )</pre>
        `,
      },

      "security-perf": {
        group: "Advanced",
        title: "Packages, Security & Performance",
        lead: "Bundled packages, Plugin Analyzer behavior, Safe Mode, and battery optimization rules.",
        html: `
          <h2 id="pip-packages">Bundled Packages</h2>
          <p>Already packaged inside the APK: <code>requests</code>, <code>beautifulsoup4</code>, <code>lxml</code>, <code>pillow</code>, <code>PyYAML</code>, <code>packaging</code>, <code>debugpy</code>. Extra pure-Python packages can be added in <code>__requirements__</code>.</p>
          <h2 id="battery">Performance & Battery Rules</h2>
          <ul>
            <li>Never execute network or blocking disk I/O on the UI thread or inside <code>onDraw</code> / <code>buildLayout</code>.</li>
            <li>Cache <code>get_method</code> / <code>get_field</code> handles once during <code>on_plugin_load()</code>.</li>
            <li>Guard hot hooks with <code>@hook_filters(...)</code> and check <code>self.stop_event.wait(...)</code> in background threads.</li>
            <li>Avoid code obfuscation (<code>eval</code>/<code>exec</code> + encrypted blobs) so <b>Plugin Analyzer</b> does not flag your plugin.</li>
          </ul>
        `,
      },

      generator: {
        group: "Tools",
        title: "Interactive .plugin Generator",
        lead: "Customize metadata and hooks below, then copy or download your starter .plugin file.",
        isGenerator: true,
        html: "",
      },
    },
  };

  return { UI_STRINGS, NAV_GROUPS, PAGES };
})();
