(() => {
  const DEFAULT_RATE = 90000;
  const SKIP_TAGS = new Set([
    "SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "INPUT",
    "SELECT", "CODE", "PRE", "SVG", "CANVAS", "IFRAME"
  ]);

  // تشخیص فرمت‌های رایج دلار ($20, $1,299.99, US$ 49, 20 USD)
  const PRICE_REGEX =
    /(?:(?:US\s*)?\$|\bUSD\s*)(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\b|\b(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?|\d+(?:\.\d{1,2})?)\s*USD\b/gi;

  let currentRate = DEFAULT_RATE;
  let isEnabled = true;
  let isScanning = false;
  let scanTimer = null;

  function injectStyles() {
    if (document.getElementById("tomanify-style")) return;
    const style = document.createElement("style");
    style.id = "tomanify-style";
    style.textContent = `
      .tomanify-badge {
        display: inline-flex !important;
        align-items: center !important;
        margin: 0 5px !important;
        padding: 2px 7px !important;
        border-radius: 6px !important;
        background: #0f172a !important;
        color: #38bdf8 !important;
        border: 1px solid rgba(56, 189, 248, 0.55) !important;
        font-size: 0.78em !important;
        font-weight: 700 !important;
        line-height: 1.35 !important;
        direction: rtl !important;
        unicode-bidi: isolate !important;
        vertical-align: middle !important;
        font-family: Tahoma, system-ui, sans-serif !important;
        box-shadow: 0 0 8px rgba(56, 189, 248, 0.25) !important;
        white-space: nowrap !important;
      }
      html.tomanify-off .tomanify-badge {
        display: none !important;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function formatToman(usd) {
    return Math.round(usd * currentRate).toLocaleString("fa-IR") + " تومان";
  }

  function createBadge(usd) {
    const span = document.createElement("span");
    span.className = "tomanify-badge";
    span.dataset.usd = String(usd);
    span.textContent = formatToman(usd);
    return span;
  }

  function processSplitPrices(root) {
    if (!root || !root.querySelectorAll) return;
    // پشتیبانی اختصاصی از قیمت‌های تکه‌تکه در سایت‌هایی مثل آمازون
    const priceEls = root.querySelectorAll(".a-price:not([data-tomanify-done])");
    for (const el of priceEls) {
      el.setAttribute("data-tomanify-done", "1");
      const raw = (el.querySelector(".a-offscreen") || el).textContent || "";
      PRICE_REGEX.lastIndex = 0;
      const m = PRICE_REGEX.exec(raw);
      if (!m) continue;
      const numStr = (m[1] || m[2] || "").replace(/,/g, "");
      const usd = parseFloat(numStr);
      if (!isNaN(usd) && usd > 0) {
        el.insertAdjacentElement("afterend", createBadge(usd));
      }
    }
  }

  function scanRoot(root) {
    if (!root || isScanning) return;
    isScanning = true;
    try {
      processSplitPrices(root);

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT;
          if (parent.closest(".tomanify-badge, [data-tomanify-done]")) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!node.nodeValue || (!node.nodeValue.includes("$") && !/usd/i.test(node.nodeValue))) {
            return NodeFilter.FILTER_SKIP;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });

      const nodesToProcess = [];
      let n;
      while ((n = walker.nextNode())) {
        nodesToProcess.push(n);
      }

      for (const textNode of nodesToProcess) {
        const text = textNode.nodeValue;
        PRICE_REGEX.lastIndex = 0;
        let lastIdx = 0;
        let match;
        let hasMatch = false;
        const frag = document.createDocumentFragment();

        while ((match = PRICE_REGEX.exec(text)) !== null) {
          const numStr = (match[1] || match[2] || "").replace(/,/g, "");
          const usd = parseFloat(numStr);
          if (isNaN(usd) || usd <= 0) continue;

          hasMatch = true;
          const endIdx = match.index + match[0].length;
          frag.appendChild(document.createTextNode(text.slice(lastIdx, endIdx)));
          frag.appendChild(createBadge(usd));
          lastIdx = endIdx;
        }

        if (hasMatch && textNode.parentNode) {
          if (lastIdx < text.length) {
            frag.appendChild(document.createTextNode(text.slice(lastIdx)));
          }
          textNode.parentNode.replaceChild(frag, textNode);
        }
      }
    } finally {
      isScanning = false;
    }
  }

  function refreshAllBadges() {
    const badges = document.querySelectorAll(".tomanify-badge");
    for (const badge of badges) {
      const usd = parseFloat(badge.dataset.usd);
      if (!isNaN(usd)) {
        badge.textContent = formatToman(usd);
      }
    }
  }

  function scheduleScan() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(() => {
      if (isEnabled && document.body) scanRoot(document.body);
    }, 300);
  }

  // راه‌اندازی اولیه
  injectStyles();
  chrome.storage.local.get({ enabled: true, rate: DEFAULT_RATE }, (data) => {
    isEnabled = data.enabled;
    currentRate = data.rate;
    document.documentElement.classList.toggle("tomanify-off", !isEnabled);
    if (isEnabled && document.body) scanRoot(document.body);
  });

  // اعمال آنی تغییرات نرخ دلار یا دکمه خاموش/روشن روی همه تب‌ها
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.rate) {
      currentRate = changes.rate.newValue;
      refreshAllBadges();
    }
    if (changes.enabled) {
      isEnabled = changes.enabled.newValue;
      document.documentElement.classList.toggle("tomanify-off", !isEnabled);
      if (isEnabled && document.body) scanRoot(document.body);
    }
  });

  // رصد محتوای جدید در سایت‌های داینامیک
  const observer = new MutationObserver((mutations) => {
    if (!isEnabled || isScanning) return;
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1 && !node.classList?.contains("tomanify-badge")) {
          scheduleScan();
          return;
        }
      }
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();