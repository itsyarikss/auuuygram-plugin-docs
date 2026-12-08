(() => {
  const { UI_STRINGS, NAV_GROUPS, PAGES } = window.AUUUY_DOCS;

  const state = {
    lang: localStorage.getItem("auuuy_docs_lang") || "ru",
    theme: localStorage.getItem("auuuy_docs_theme") || "dark",
    pageId: "overview",
  };

  const sidebar = document.getElementById("sidebar");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const sidebarNav = document.getElementById("sidebarNav");
  const articleRoot = document.getElementById("articleRoot");
  const generatorRoot = document.getElementById("generatorRoot");
  const pagerRoot = document.getElementById("pagerRoot");
  const tocNav = document.getElementById("tocNav");
  const breadcrumbs = document.getElementById("breadcrumbs");
  const searchModal = document.getElementById("searchModal");
  const modalSearchInput = document.getElementById("modalSearchInput");
  const searchResults = document.getElementById("searchResults");

  function flatOrder() {
    return NAV_GROUPS[state.lang].flatMap((g) => g.items);
  }

  function resolveHashPage() {
    const raw = (location.hash || "").replace(/^#/, "");
    if (raw && PAGES[state.lang][raw]) {
      state.pageId = raw;
    } else if (!PAGES[state.lang][state.pageId]) {
      state.pageId = "overview";
    }
  }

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
      if (idx > lastIndex) out += escapeHtml(code.slice(lastIndex, idx));
      const tok = match[0];
      let cls = "tok-num";
      if (tok.startsWith("#")) cls = "tok-com";
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = "tok-str";
      else if (/^[a-zA-Z]/.test(tok)) cls = "tok-kw";
      out += `<span class="${cls}">${escapeHtml(tok)}</span>`;
      lastIndex = idx + tok.length;
    }
    if (lastIndex < code.length) out += escapeHtml(code.slice(lastIndex));
    return out;
  }

  function enhanceCodeBlocks(root) {
    const strings = UI_STRINGS[state.lang];
    root.querySelectorAll("pre").forEach((pre) => {
      if (pre.closest(".code-card")) return;
      const raw = pre.textContent;
      const card = document.createElement("div");
      card.className = "code-card";

      const head = document.createElement("div");
      head.className = "code-card-head";
      head.innerHTML = `<span>${pre.dataset.lang || "python"}</span>`;

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "code-btn";
      copyBtn.textContent = strings.copy;
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(raw);
        copyBtn.textContent = strings.copied;
        setTimeout(() => (copyBtn.textContent = UI_STRINGS[state.lang].copy), 1300);
      });

      const actions = document.createElement("div");
      actions.className = "code-card-actions";
      actions.appendChild(copyBtn);
      head.appendChild(actions);

      const codeEl = document.createElement("code");
      codeEl.innerHTML = highlightPython(raw);
      pre.textContent = "";
      pre.appendChild(codeEl);

      pre.parentNode.insertBefore(card, pre);
      card.appendChild(head);
      card.appendChild(pre);
    });
  }

  function buildToc() {
    tocNav.innerHTML = "";
    const headings = Array.from(articleRoot.querySelectorAll("h2, h3"));
    if (!headings.length) {
      tocNav.innerHTML = `<span class="toc-link" style="opacity:.55">—</span>`;
      return;
    }
    headings.forEach((h, idx) => {
      if (!h.id) h.id = `heading-${idx}`;
      const link = document.createElement("a");
      link.className = "toc-link" + (h.tagName === "H3" ? " sub" : "") + (idx === 0 ? " active" : "");
      link.href = `#${state.pageId}`;
      link.textContent = h.textContent;
      link.addEventListener("click", (e) => {
        e.preventDefault();
        h.scrollIntoView({ behavior: "smooth", block: "start" });
        tocNav.querySelectorAll(".toc-link").forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      });
      tocNav.appendChild(link);
    });
  }

  function renderSidebar() {
    sidebarNav.innerHTML = "";
    NAV_GROUPS[state.lang].forEach((group) => {
      const wrap = document.createElement("div");
      wrap.className = "nav-group";
      const label = document.createElement("div");
      label.className = "nav-group-label";
      label.textContent = group.label;
      wrap.appendChild(label);

      group.items.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nav-item" + (item.id === state.pageId ? " active" : "");
        btn.textContent = item.title;
        btn.addEventListener("click", () => navigateTo(item.id));
        wrap.appendChild(btn);
      });
      sidebarNav.appendChild(wrap);
    });
  }

  function renderPager() {
    const strings = UI_STRINGS[state.lang];
    const order = flatOrder();
    const idx = order.findIndex((i) => i.id === state.pageId);
    pagerRoot.innerHTML = "";
    if (idx > 0) {
      const prev = order[idx - 1];
      const a = document.createElement("a");
      a.className = "pager-card";
      a.href = `#${prev.id}`;
      a.innerHTML = `<span class="pager-label">← ${strings.prev}</span><span class="pager-title">${prev.title}</span>`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(prev.id);
      });
      pagerRoot.appendChild(a);
    }
    if (idx >= 0 && idx < order.length - 1) {
      const next = order[idx + 1];
      const a = document.createElement("a");
      a.className = "pager-card next";
      a.href = `#${next.id}`;
      a.innerHTML = `<span class="pager-label">${strings.next} →</span><span class="pager-title">${next.title}</span>`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo(next.id);
      });
      pagerRoot.appendChild(a);
    }
  }

  function renderGenerator() {
    const id = (document.getElementById("genId").value || "my_plugin").trim();
    const name = (document.getElementById("genName").value || "My Plugin").trim();
    const author = (document.getElementById("genAuthor").value || "Author").trim();
    const version = (document.getElementById("genVersion").value || "1.0.0").trim();
    const useSend = document.getElementById("genSendHook").checked;
    const useSettings = document.getElementById("genSettings").checked;
    const useMenu = document.getElementById("genMenuItem").checked;
    const useQueue = document.getElementById("genQueue").checked;

    const baseImports = ["BasePlugin"];
    if (useSend) baseImports.push("HookResult", "HookStrategy");
    if (useMenu) baseImports.push("MenuItemData", "MenuItemType");

    const lines = [`from base_plugin import ${baseImports.join(", ")}`];
    if (useSettings) lines.push("from ui.settings import Header, Switch, Input");
    if (useMenu || useQueue) lines.push("from ui.bulletin import BulletinHelper");
    if (useQueue) {
      lines.push("from client_utils import run_on_queue, EXTERNAL_NETWORK_QUEUE");
      lines.push("from android_utils import run_on_ui_thread");
    }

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

    if (!useSend && !useMenu && !useQueue) {
      lines.push("        self.log('Plugin loaded')");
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
      if (useQueue) lines.push("        run_on_queue(self._bg_init, queue_name=EXTERNAL_NETWORK_QUEUE)");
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
      lines.push("", "    def on_send_message_hook(self, account: int, params):");
      if (useSettings) {
        lines.push("        if not self.get_setting(\"enabled\", True):", "            return HookResult()");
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

    if (useQueue) {
      lines.push(
        "",
        "    def _bg_init(self):",
        "        # Safe background initialization",
        "        run_on_ui_thread(lambda: self.log(\"Background worker finished\"))"
      );
    }

    const code = lines.join("\n") + "\n";
    document.getElementById("genFileName").textContent = `${id}.plugin`;
    document.getElementById("genPreview").innerHTML = highlightPython(code);
    return { id, code };
  }

  function render() {
    const strings = UI_STRINGS[state.lang];
    const page = PAGES[state.lang][state.pageId] || PAGES[state.lang].overview;

    document.documentElement.lang = state.lang;
    document.documentElement.dataset.theme = state.theme;
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
    document.getElementById("searchPlaceholderLabel").textContent = strings.searchPlaceholder;
    document.getElementById("tocTitle").textContent = strings.tocTitle;
    document.getElementById("sidebarNoteTitle").textContent = strings.sidebarNoteTitle;
    document.getElementById("sidebarNoteBody").textContent = strings.sidebarNoteBody;
    document.getElementById("genTitle").textContent = strings.genTitle;
    document.getElementById("genSubtitle").textContent = strings.genSubtitle;
    document.getElementById("lblSendHook").textContent = strings.lblSendHook;
    document.getElementById("lblSettings").textContent = strings.lblSettings;
    document.getElementById("lblMenuItem").textContent = strings.lblMenuItem;
    document.getElementById("lblQueue").textContent = strings.lblQueue;
    document.getElementById("genCopyBtn").textContent = strings.copy;
    document.getElementById("genDownloadBtn").textContent = strings.download;
    document.getElementById("siteFooter").textContent = strings.footer;
    modalSearchInput.placeholder = strings.modalPlaceholder;

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });

    breadcrumbs.innerHTML = `<span>${escapeHtml(page.group)}</span><span class="sep">›</span><span class="curr">${escapeHtml(page.title)}</span>`;

    if (page.isGenerator) {
      articleRoot.innerHTML = `<h1>${escapeHtml(page.title)}</h1><p class="lead">${escapeHtml(page.lead)}</p>`;
      generatorRoot.classList.remove("hidden");
      renderGenerator();
    } else {
      generatorRoot.classList.add("hidden");
      articleRoot.innerHTML = `<h1>${escapeHtml(page.title)}</h1><p class="lead">${escapeHtml(page.lead)}</p>${page.html}`;
      enhanceCodeBlocks(articleRoot);
    }

    renderSidebar();
    buildToc();
    renderPager();
  }

  function navigateTo(pageId) {
    if (!PAGES[state.lang][pageId]) return;
    state.pageId = pageId;
    if (location.hash !== `#${pageId}`) {
      history.replaceState(null, "", `#${pageId}`);
    }
    sidebar.classList.remove("open");
    mobileBackdrop.classList.remove("open");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openSearch() {
    searchModal.classList.remove("hidden");
    modalSearchInput.value = "";
    renderSearchResults("");
    setTimeout(() => modalSearchInput.focus(), 20);
  }

  function closeSearch() {
    searchModal.classList.add("hidden");
  }

  function renderSearchResults(query) {
    const strings = UI_STRINGS[state.lang];
    const q = query.trim().toLowerCase();
    searchResults.innerHTML = "";
    if (!q) {
      searchResults.innerHTML = `<div class="search-result-snippet" style="padding:12px">${strings.searchHint}</div>`;
      return;
    }

    const matches = [];
    Object.entries(PAGES[state.lang]).forEach(([id, page]) => {
      const text = `${page.title} ${page.lead} ${page.html.replace(/<[^>]+>/g, " ")}`.replace(/\s+/g, " ");
      const idx = text.toLowerCase().indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 40);
        const snippet = (start > 0 ? "..." : "") + text.slice(start, idx + 110) + "...";
        matches.push({ id, title: page.title, group: page.group, snippet });
      }
    });

    if (!matches.length) {
      searchResults.innerHTML = `<div class="search-result-snippet" style="padding:12px">${strings.emptySearch}</div>`;
      return;
    }

    matches.forEach((m) => {
      const a = document.createElement("a");
      a.className = "search-result-item";
      a.href = `#${m.id}`;
      a.innerHTML = `<div class="search-result-title">${escapeHtml(m.group)} › ${escapeHtml(m.title)}</div><div class="search-result-snippet">${escapeHtml(m.snippet)}</div>`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        closeSearch();
        navigateTo(m.id);
      });
      searchResults.appendChild(a);
    });
  }

  // Events
  window.addEventListener("hashchange", () => {
    resolveHashPage();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal.classList.contains("hidden")) openSearch();
      else closeSearch();
    } else if (e.key === "Escape") {
      closeSearch();
      sidebar.classList.remove("open");
      mobileBackdrop.classList.remove("open");
    }
  });

  document.getElementById("searchTrigger").addEventListener("click", openSearch);
  document.getElementById("searchModalBackdrop").addEventListener("click", closeSearch);
  modalSearchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("auuuy_docs_lang", state.lang);
      render();
    });
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("auuuy_docs_theme", state.theme);
    render();
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    sidebar.classList.toggle("open");
    mobileBackdrop.classList.toggle("open");
  });
  mobileBackdrop.addEventListener("click", () => {
    sidebar.classList.remove("open");
    mobileBackdrop.classList.remove("open");
  });

  ["genId", "genName", "genAuthor", "genVersion", "genSendHook", "genSettings", "genMenuItem", "genQueue"].forEach((id) => {
    const el = document.getElementById(id);
    el.addEventListener("input", renderGenerator);
    el.addEventListener("change", renderGenerator);
  });

  document.getElementById("genCopyBtn").addEventListener("click", () => {
    const { code } = renderGenerator();
    navigator.clipboard.writeText(code);
    const btn = document.getElementById("genCopyBtn");
    btn.textContent = UI_STRINGS[state.lang].copied;
    setTimeout(() => (btn.textContent = UI_STRINGS[state.lang].copy), 1300);
  });

  document.getElementById("genDownloadBtn").addEventListener("click", () => {
    const { id, code } = renderGenerator();
    const blob = new Blob([code], { type: "text/x-python;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${id}.plugin`;
    a.click();
    URL.revokeObjectURL(url);
  });

  resolveHashPage();
  render();
})();
