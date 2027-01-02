const ORIGIN = "https://www.mcl39.com";
const PAGE_URL = `${ORIGIN}/page.html`;
const CACHE_KEY = "yisux-newtab-cache-v1";
const COVER_CACHE = "yisux-newtab-covers-v1";
const IMMERSIVE_KEY = "yisux-immersive";
const REVALIDATE_COOLDOWN_MS = 60 * 1000;

const siteNav = document.getElementById("site-nav");
const refreshBtn = document.getElementById("refresh-btn");
const immersiveEnter = document.getElementById("immersive-enter");
const immersiveExit = document.getElementById("immersive-exit");
const tocList = document.getElementById("toc-list");
const contentEl = document.getElementById("collection-content");

let currentSections = [];
let currentSerialized = "";
let activeSectionId = "";
let rafId = 0;
let isRefreshing = false;
let objectUrls = [];

function resolveUrl(raw) {
  if (!raw) return "";
  try {
    return new URL(raw, ORIGIN).href;
  } catch {
    return "";
  }
}

function extractLqip(styleText) {
  if (!styleText) return "";
  const match = styleText.match(/--lqip\s*:\s*url\((['"]?)(data:image\/[^'")]+)\1\)/i);
  return match ? match[2] : "";
}

function safeHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
}

function parsePageHtml(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const sections = [];

  for (const sec of doc.querySelectorAll("section.collection-section")) {
    const id = sec.getAttribute("id") || "";
    const title = sec.querySelector("h1")?.textContent?.trim() || "";
    if (!id || !title) continue;

    const cards = [];
    for (const card of sec.querySelectorAll("article.site-card")) {
      const anchor = card.querySelector("a[href]");
      const href = resolveUrl(anchor?.getAttribute("href") || "");
      const cardTitle = card.querySelector("h2")?.textContent?.trim() || "";
      if (!href || !cardTitle) continue;

      const frame = card.querySelector(".cover-frame");
      const coverImg = card.querySelector("img.site-cover");
      const faviconImg = card.querySelector(".site-title img");

      cards.push({
        href,
        title: cardTitle,
        coverUrl: resolveUrl(coverImg?.getAttribute("src") || ""),
        coverLeft: Boolean(frame?.classList.contains("cover-frame--left")),
        lqip: extractLqip(frame?.getAttribute("style") || ""),
        faviconUrl: resolveUrl(faviconImg?.getAttribute("src") || ""),
      });
    }

    if (cards.length) {
      sections.push({ id, title, cards });
    }
  }

  return sections;
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.sections) || !parsed.sections.length) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(sections, meta = {}) {
  const now = Date.now();
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        fetchedAt: now,
        checkedAt: now,
        etag: meta.etag || "",
        lastModified: meta.lastModified || "",
        sections,
      }),
    );
  } catch {
    /* ignore quota errors */
  }
}

function touchCacheCheckedAt(cached) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        ...cached,
        checkedAt: Date.now(),
      }),
    );
  } catch {
    /* ignore quota errors */
  }
}

function revokeObjectUrls() {
  for (const url of objectUrls) {
    URL.revokeObjectURL(url);
  }
  objectUrls = [];
}

async function loadCover(imgEl, coverUrl) {
  if (!coverUrl) return;
  try {
    if ("caches" in window) {
      const cache = await caches.open(COVER_CACHE);
      const cached = await cache.match(coverUrl);
      if (cached) {
        const blob = await cached.blob();
        const objectUrl = URL.createObjectURL(blob);
        objectUrls.push(objectUrl);
        imgEl.src = objectUrl;
        return;
      }
    }
  } catch {
    /* fall through to direct URL */
  }
  imgEl.src = coverUrl;
}

async function syncCoverCache(sections, { refreshAll = false } = {}) {
  if (!("caches" in window)) return;
  const keep = new Set();
  for (const section of sections) {
    for (const card of section.cards) {
      if (card.coverUrl.startsWith(ORIGIN)) keep.add(card.coverUrl);
    }
  }

  try {
    const cache = await caches.open(COVER_CACHE);
    const existingKeys = await cache.keys();
    for (const req of existingKeys) {
      if (!keep.has(req.url)) {
        await cache.delete(req);
      }
    }

    await Promise.all(
      [...keep].map(async (url) => {
        if (!refreshAll) {
          const hit = await cache.match(url);
          if (hit) return;
        }
        try {
          const res = await fetch(url, refreshAll ? { cache: "reload" } : undefined);
          if (res.ok) await cache.put(url, res);
        } catch {
          /* ignore single cover error */
        }
      }),
    );
  } catch {
    /* ignore cache errors */
  }
}

function setActiveToc(id) {
  activeSectionId = id;
  for (const link of tocList.querySelectorAll(".toc-link")) {
    const isActive = link.dataset.sectionId === id;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function updateActiveSection() {
  if (!currentSections.length) return;
  if (
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
  ) {
    setActiveToc(currentSections[currentSections.length - 1].id);
    return;
  }

  let current = currentSections[0].id;
  for (const section of currentSections) {
    const el = document.getElementById(section.id);
    if (el && el.getBoundingClientRect().top <= 140) {
      current = section.id;
    }
  }
  setActiveToc(current);
}

function handleScroll() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = 0;
    updateActiveSection();
  });
}

function scrollToSection(id) {
  setActiveToc(id);
  const el = document.getElementById(id);
  if (el) {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }
}

function render(sections) {
  revokeObjectUrls();
  currentSections = sections;
  currentSerialized = JSON.stringify(sections);

  const tocFrag = document.createDocumentFragment();
  for (const section of sections) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "toc-link";
    a.href = `#${section.id}`;
    a.dataset.sectionId = section.id;
    a.textContent = section.title;
    a.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToSection(section.id);
    });
    li.appendChild(a);
    tocFrag.appendChild(li);
  }
  tocList.replaceChildren(tocFrag);

  const contentFrag = document.createDocumentFragment();
  sections.forEach((section, sectionIndex) => {
    const secEl = document.createElement("section");
    secEl.id = section.id;
    secEl.className = "collection-section";

    const h1 = document.createElement("h1");
    h1.textContent = section.title;
    secEl.appendChild(h1);

    const grid = document.createElement("div");
    grid.className = "site-grid";
    grid.setAttribute("aria-label", `${section.title} 收藏列表`);

    for (const card of section.cards) {
      const article = document.createElement("article");
      article.className = "site-card";

      const anchor = document.createElement("a");
      anchor.href = card.href;
      anchor.setAttribute("aria-label", `打开 ${card.title}`);

      const frame = document.createElement("div");
      frame.className = card.coverLeft
        ? "cover-frame cover-frame--left"
        : "cover-frame";
      if (card.lqip) {
        frame.style.setProperty("--lqip", `url(${card.lqip})`);
      }

      if (card.coverUrl) {
        const img = document.createElement("img");
        img.className = "site-cover";
        img.alt = `${card.title} 网站封面`;
        img.loading = sectionIndex === 0 ? "eager" : "lazy";
        img.decoding = "async";
        img.addEventListener("load", () => {
          frame.classList.add("is-loaded");
        });
        img.addEventListener("error", () => {
          frame.classList.add("is-failed");
        });
        frame.appendChild(img);
        void loadCover(img, card.coverUrl);
      }

      const titleRow = document.createElement("div");
      titleRow.className = "site-title";

      if (card.faviconUrl) {
        const fav = document.createElement("img");
        fav.src = card.faviconUrl;
        fav.alt = "";
        fav.setAttribute("aria-hidden", "true");
        fav.addEventListener("error", () => {
          const host = safeHostname(card.href);
          const fallback = host
            ? `https://www.google.com/s2/favicons?domain=${host}&sz=64`
            : "";
          if (!fallback || fav.src === fallback) {
            fav.style.display = "none";
            return;
          }
          fav.src = fallback;
        });
        titleRow.appendChild(fav);
      }

      const h2 = document.createElement("h2");
      h2.textContent = card.title;
      titleRow.appendChild(h2);

      anchor.appendChild(frame);
      anchor.appendChild(titleRow);
      article.appendChild(anchor);
      grid.appendChild(article);
    }

    secEl.appendChild(grid);
    contentFrag.appendChild(secEl);
  });

  contentEl.replaceChildren(contentFrag);
  if (sections.length) {
    setActiveToc(
      sections.some((s) => s.id === activeSectionId)
        ? activeSectionId
        : sections[0].id,
    );
    updateActiveSection();
  }
}

function renderFallbackMessage(message) {
  const p = document.createElement("p");
  p.className = "status-note";
  p.append(document.createTextNode(`${message} `));

  const link = document.createElement("a");
  link.href = PAGE_URL;
  link.textContent = "打开原页面";
  p.appendChild(link);

  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "status-retry";
  retry.textContent = "重试";
  retry.addEventListener("click", () => {
    void refreshFromRemote({ force: true, silent: false });
  });
  p.appendChild(retry);

  contentEl.replaceChildren(p);
}

function setRefreshing(active) {
  isRefreshing = active;
  refreshBtn.classList.toggle("is-spinning", active);
  refreshBtn.disabled = active;
}

async function refreshFromRemote({ force = false, silent = false } = {}) {
  if (isRefreshing) return;
  isRefreshing = true;
  if (!silent) setRefreshing(true);

  const cached = readCache();
  try {
    const headers = {};
    if (!force && cached) {
      if (cached.etag) headers["If-None-Match"] = cached.etag;
      if (cached.lastModified) headers["If-Modified-Since"] = cached.lastModified;
    }

    const res = await fetch(PAGE_URL, {
      cache: force ? "reload" : "no-cache",
      headers,
    });

    if (res.status === 304 && cached) {
      touchCacheCheckedAt(cached);
      return;
    }

    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const sections = parsePageHtml(html);
    if (!sections.length) throw new Error("未解析到收藏内容");

    writeCache(sections, {
      etag: res.headers.get("etag") || "",
      lastModified: res.headers.get("last-modified") || "",
    });
    const serialized = JSON.stringify(sections);
    if (force) {
      await syncCoverCache(sections, { refreshAll: true });
      render(sections);
    } else {
      if (!currentSections.length || serialized !== currentSerialized) {
        render(sections);
      }
      void syncCoverCache(sections);
    }
  } catch (err) {
    if (!currentSections.length) {
      renderFallbackMessage(`暂时无法拉取内容（${err?.message || "网络异常"}）。`);
    }
  } finally {
    isRefreshing = false;
    if (!silent) setRefreshing(false);
  }
}

function setImmersive(next) {
  document.documentElement.classList.toggle("is-immersive", next);
  siteNav.classList.toggle("is-hidden", next);
  if (next) siteNav.setAttribute("aria-hidden", "true");
  else siteNav.removeAttribute("aria-hidden");
  immersiveEnter.setAttribute("aria-pressed", String(next));
  immersiveExit.hidden = !next;

  try {
    if (next) localStorage.setItem(IMMERSIVE_KEY, "1");
    else localStorage.removeItem(IMMERSIVE_KEY);
  } catch {
    /* ignore storage errors */
  }
}

function init() {
  let immersive = false;
  try {
    immersive = localStorage.getItem(IMMERSIVE_KEY) === "1";
  } catch {
    immersive = false;
  }
  setImmersive(immersive);

  refreshBtn.addEventListener("click", () => {
    void refreshFromRemote({ force: true, silent: false });
  });
  immersiveEnter.addEventListener("click", () => {
    setImmersive(true);
  });
  immersiveExit.addEventListener("click", () => {
    setImmersive(false);
  });
  window.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      document.documentElement.classList.contains("is-immersive")
    ) {
      setImmersive(false);
    }
  });
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll, { passive: true });

  const cached = readCache();
  if (cached) {
    render(cached.sections);
    const lastChecked = cached.checkedAt || cached.fetchedAt || 0;
    if (Date.now() - lastChecked >= REVALIDATE_COOLDOWN_MS) {
      void refreshFromRemote({ force: false, silent: true });
    }
  } else {
    void refreshFromRemote({ force: false, silent: false });
  }
}

init();
