<template>
  <div class="collection-page">
    <SiteNav active="page" />

    <main class="collection-main">
      <aside class="collection-toc" aria-label="分类目录">
        <nav class="toc-nav">
          <ul class="toc-list">
            <li v-for="section in sections" :key="section.id">
              <a
                class="toc-link"
                :class="{ active: activeSection === section.id }"
                :href="`#${section.id}`"
                :aria-current="activeSection === section.id ? 'location' : undefined"
                @click.prevent="scrollToSection(section.id)"
              >
                {{ section.label }}
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <div class="collection-content">
      <section id="personal-agent" class="collection-section">
        <h1>Personal Agent</h1>

        <div class="site-grid" aria-label="Personal Agent 收藏列表">
          <article class="site-card">
            <a
              href="https://muse.ai/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Muse（新窗口）"
            >
              <SiteCover slug="meta-muse" alt="Muse 网站封面" eager />
              <div class="site-title">
                <img
                  :src="museFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'muse.ai')"
                />
                <h2>Muse</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://hark.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Hark Pro（新窗口）"
            >
              <SiteCover slug="hark-pro" alt="Hark Pro 网站封面" eager />
              <div class="site-title">
                <img
                  :src="harkProFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'hark.com')"
                />
                <h2>Hark Pro</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://todayai.cn/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Today（新窗口）"
            >
              <SiteCover slug="today-ai" alt="Today 网站封面" eager />
              <div class="site-title">
                <img
                  :src="todayAiFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'todayai.cn')"
                />
                <h2>Today</h2>
              </div>
            </a>
          </article>
        </div>
      </section>

      <section id="pages-dev" class="collection-section">
        <h1>Pages Dev</h1>

        <div class="site-grid" aria-label="开发网站收藏列表">
        <article class="site-card">
          <a
            href="https://claude.dev/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 claude.dev（新窗口）"
          >
            <SiteCover slug="claude-dev" alt="claude.dev 网站封面" position="left" eager />
            <div class="site-title">
              <img :src="claudeFavicon" alt="" aria-hidden="true" />
              <h2>Claude Dev</h2>
            </div>
          </a>
        </article>

        <article class="site-card">
          <a
            href="https://qwen.ai/research"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 Qwen Research（新窗口）"
          >
            <SiteCover slug="qwen-research" alt="Qwen Research 网站封面" eager />
            <div class="site-title">
              <img :src="qwenFavicon" alt="" aria-hidden="true" />
              <h2>Qwen Research</h2>
            </div>
          </a>
        </article>

        <article class="site-card">
          <a
            href="https://lobste.rs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 Lobsters（新窗口）"
          >
            <SiteCover slug="lobste-rs" alt="Lobsters 网站封面" />
            <div class="site-title">
              <img
                :src="lobstersFavicon"
                alt=""
                aria-hidden="true"
                @error="useFaviconFallback($event, 'lobste.rs')"
              />
              <h2>Lobsters</h2>
            </div>
          </a>
        </article>

        <article class="site-card">
          <a
            href="https://news.ycombinator.com/news"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 Hacker News（新窗口）"
          >
            <SiteCover slug="hacker-news" alt="Hacker News 网站封面" />
            <div class="site-title">
              <img
                :src="hackerNewsFavicon"
                alt=""
                aria-hidden="true"
                @error="useFaviconFallback($event, 'news.ycombinator.com')"
              />
              <h2>Hacker News</h2>
            </div>
          </a>
        </article>

        <article class="site-card">
          <a
            href="https://developers.openai.com/tracks/building-agents"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 OpenAI Building Agents（新窗口）"
          >
            <SiteCover slug="openai-building-agents" alt="OpenAI Building Agents 网站封面" />
            <div class="site-title">
              <img
                :src="openaiBuildingAgentsFavicon"
                alt=""
                aria-hidden="true"
                @error="useFaviconFallback($event, 'developers.openai.com')"
              />
              <h2>OpenAI Building Agents</h2>
            </div>
          </a>
        </article>

        <article class="site-card">
          <a
            href="https://mistral.ai/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="打开 Mistral AI（新窗口）"
          >
            <SiteCover slug="mistral-ai" alt="Mistral AI 网站封面" />
            <div class="site-title">
              <img
                :src="mistralFavicon"
                alt=""
                aria-hidden="true"
                @error="useFaviconFallback($event, 'mistral.ai')"
              />
              <h2>Mistral AI</h2>
            </div>
          </a>
        </article>
        </div>
      </section>

      <section id="pages-free" class="collection-section">
        <h1>Pages Free</h1>

        <div class="site-grid" aria-label="免费资源网站收藏列表">
          <article class="site-card">
            <a
              href="https://freeegg.top/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 FreeEgg（新窗口）"
            >
              <SiteCover slug="freeegg-top" alt="FreeEgg 网站封面" />
              <div class="site-title">
                <img :src="freeEggFavicon" alt="" aria-hidden="true" />
                <h2>FreeEgg 赛博鸡蛋</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://xiaohuanxiong.com/work/home?lang=zh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 商汤小浣熊（新窗口）"
            >
              <SiteCover slug="xiaohuanxiong" alt="商汤小浣熊 网站封面" />
              <div class="site-title">
                <img
                  :src="xiaohuanxiongFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'xiaohuanxiong.com')"
                />
                <h2>商汤小浣熊</h2>
              </div>
            </a>
          </article>
        </div>
      </section>

      <section id="pages-design" class="collection-section">
        <h1>Pages Design</h1>

        <div class="site-grid" aria-label="文章收藏列表">
          <article class="site-card">
            <a
              href="https://www.behance.net/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Behance（新窗口）"
            >
              <SiteCover slug="behance" alt="Behance 网站封面" />
              <div class="site-title">
                <img
                  :src="behanceFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'behance.net')"
                />
                <h2>Behance</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://dribbble.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Dribbble（新窗口）"
            >
              <SiteCover slug="dribbble" alt="Dribbble 网站封面" />
              <div class="site-title">
                <img
                  :src="dribbbleFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'dribbble.com')"
                />
                <h2>Dribbble</h2>
              </div>
            </a>
          </article>
          <article class="site-card">
            <a
              href="https://chloemaillot.fr/writing/designing-the-wait"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Designing the Wait（新窗口）"
            >
              <SiteCover slug="designing-the-wait" alt="Designing the Wait 文章封面" />
              <div class="site-title">
                <img
                  :src="designingWaitFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'chloemaillot.fr')"
                />
                <h2>Designing the Wait</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://motion.dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Motion（新窗口）"
            >
              <SiteCover slug="motion-dev" alt="Motion 网站封面" />
              <div class="site-title">
                <img
                  :src="motionFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'motion.dev')"
                />
                <h2>Motion</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://recent.design/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Recent（新窗口）"
            >
              <SiteCover slug="recent-design" alt="Recent Design 网站封面" />
              <div class="site-title">
                <img
                  :src="recentFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'recent.design')"
                />
                <h2>Recent</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://toolcraft.sh/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Toolcraft（新窗口）"
            >
              <SiteCover slug="toolcraft-sh" alt="Toolcraft 网站封面" />
              <div class="site-title">
                <img
                  :src="toolcraftFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'toolcraft.sh')"
                />
                <h2>Toolcraft</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://www.pinui.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Pin UI（新窗口）"
            >
              <SiteCover slug="pinui-xyz" alt="Pin UI 网站封面" />
              <div class="site-title">
                <img
                  :src="pinUiFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'pinui.xyz')"
                />
                <h2>Pin UI</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://bencho.dev/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Bencho（新窗口）"
            >
              <SiteCover slug="bencho-dev" alt="Bencho 网站封面" />
              <div class="site-title">
                <img
                  :src="benchoFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'bencho.dev')"
                />
                <h2>Bencho</h2>
              </div>
            </a>
          </article>

          <article class="site-card">
            <a
              href="https://vibrant.design/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="打开 Vibrant Design（新窗口）"
            >
              <SiteCover slug="vibrant-design" alt="Vibrant Design 网站封面" />
              <div class="site-title">
                <img
                  :src="vibrantFavicon"
                  alt=""
                  aria-hidden="true"
                  @error="useFaviconFallback($event, 'vibrant.design')"
                />
                <h2>Vibrant Design</h2>
              </div>
            </a>
          </article>
        </div>
      </section>
      </div>
    </main>

  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import SiteNav from "./SiteNav.vue";
import SiteCover from "./SiteCover.vue";

const sections = [
  { id: "personal-agent", label: "Personal Agent" },
  { id: "pages-dev", label: "Pages Dev" },
  { id: "pages-free", label: "Pages Free" },
  { id: "pages-design", label: "Pages Design" },
] as const;

const activeSection = ref<string>(sections[0].id);
let rafId = 0;

function updateActiveSection() {
  if (
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
  ) {
    activeSection.value = sections[sections.length - 1].id;
    return;
  }

  let current: string = sections[0].id;
  for (const section of sections) {
    const el = document.getElementById(section.id);
    if (el && el.getBoundingClientRect().top <= 140) {
      current = section.id;
    }
  }
  activeSection.value = current;
}

function handleScroll() {
  if (rafId) return;
  rafId = window.requestAnimationFrame(() => {
    rafId = 0;
    updateActiveSection();
  });
}

function scrollToSection(id: string) {
  activeSection.value = id;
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
  window.history.replaceState(null, "", `#${id}`);
}

onMounted(() => {
  const hash = window.location.hash.slice(1);
  if (sections.some((section) => section.id === hash)) {
    activeSection.value = hash;
  } else {
    updateActiveSection();
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", handleScroll);
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
});

const faviconUrl = (url: string) =>
  `https://deck.mcl39.com/favicon?url=${encodeURIComponent(url)}`;

const claudeFavicon = faviconUrl("https://claude.dev/");
const qwenFavicon = faviconUrl("https://qwen.ai/research");
const lobstersFavicon = faviconUrl("https://lobste.rs/");
const hackerNewsFavicon = faviconUrl("https://news.ycombinator.com/");
const openaiBuildingAgentsFavicon = faviconUrl("https://developers.openai.com/");
const mistralFavicon = faviconUrl("https://mistral.ai/");
const freeEggFavicon = faviconUrl("https://freeegg.top/");
const xiaohuanxiongFavicon = faviconUrl("https://xiaohuanxiong.com/");
const behanceFavicon = faviconUrl("https://www.behance.net/");
const dribbbleFavicon = faviconUrl("https://dribbble.com/");
const designingWaitFavicon = faviconUrl(
  "https://chloemaillot.fr/",
);
const motionFavicon = faviconUrl("https://motion.dev/");
const recentFavicon = faviconUrl("https://recent.design/");
const toolcraftFavicon = faviconUrl("https://toolcraft.sh/");
const pinUiFavicon = faviconUrl("https://www.pinui.xyz/");
const benchoFavicon = faviconUrl("https://bencho.dev/");
const vibrantFavicon = faviconUrl("https://vibrant.design/");
const museFavicon = faviconUrl("https://muse.ai/");
const harkProFavicon = faviconUrl("https://hark.com/");
const todayAiFavicon = faviconUrl("https://todayai.cn/");

function useFaviconFallback(event: Event, domain: string) {
  const image = event.currentTarget as HTMLImageElement;
  const fallback = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  if (image.src === fallback) {
    image.style.display = "none";
    return;
  }
  image.src = fallback;
}
</script>

<style scoped lang="scss">
.collection-page {
  --ink: #050505;
  --paper: #fff;
  --muted: #777777;
  --line: #e5e5e5;
  min-height: 100vh;
  color: var(--ink);
  background: var(--paper);
  font-family: Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
}

.collection-main {
  width: min(1120px, calc(100% - 64px));
  margin: 0 auto;
  padding: 82px 0 120px;
  display: grid;
  grid-template-columns: 132px minmax(0, 1fr);
  gap: 36px;
  align-items: start;
}

.collection-toc {
  position: sticky;
  top: 108px;
  transition: top 220ms ease;
}

:global(html.is-immersive) .collection-toc {
  top: 36px;
}

:global(html.is-immersive) .collection-section {
  scroll-margin-top: 32px;
}

.toc-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-left: 1px solid var(--line);
}

.toc-link {
  position: relative;
  display: block;
  padding: 7px 0 7px 14px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.4;
  text-decoration: none;
  white-space: nowrap;
  transition: color 150ms ease;

  &::before {
    content: "";
    position: absolute;
    left: -1.5px;
    top: 6px;
    bottom: 6px;
    width: 2px;
    border-radius: 999px;
    background: var(--ink);
    opacity: 0;
    transform: scaleY(0.4);
    transition: opacity 180ms ease, transform 180ms ease;
  }

  &:hover {
    color: var(--ink);
  }

  &.active {
    color: var(--ink);
    font-weight: 600;

    &::before {
      opacity: 1;
      transform: scaleY(1);
    }
  }
}

.collection-content {
  min-width: 0;
}

.collection-section {
  scroll-margin-top: 96px;
}

.collection-main h1 {
  margin: 0 0 24px;
  font-size: clamp(20px, 1.8vw, 24px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.collection-section + .collection-section {
  margin-top: 68px;
}

.site-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 24px 16px;
}

.site-card {
  min-width: 0;

  a {
    display: block;
    color: var(--ink);
    text-decoration: none;
  }

  :deep(.cover-frame) {
    border-radius: 6px;
  }

  h2 {
    margin: 0;
    font-size: clamp(14px, 1.3vw, 16px);
    font-weight: 500;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }
}

.site-title {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-top: 10px;

  img {
    width: 18px;
    height: 18px;
    flex: 0 0 18px;
    object-fit: contain;
  }
}

.site-card a:hover :deep(.cover-frame) {
  opacity: 0.9;
  transform: scale(0.99);
}

@media (max-width: 1080px) {
  .site-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .collection-main {
    display: block;
  }

  .collection-toc {
    position: sticky;
    top: 72px;
    z-index: 20;
    margin: -24px 0 32px;
    padding: 12px 0;
    background: rgba(255, 255, 255, 0.92);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--line);
  }

  .toc-list {
    display: flex;
    gap: 20px;
    border-left: 0;
    overflow-x: auto;
  }

  .toc-link {
    padding: 4px 0;

    &::before {
      left: 0;
      right: 0;
      top: auto;
      bottom: -1px;
      width: auto;
      height: 2px;
      transform: scaleX(0.4);
    }

    &.active::before {
      transform: scaleX(1);
    }
  }

  .collection-section {
    scroll-margin-top: 136px;
  }

  :global(html.is-immersive) .collection-toc {
    top: 0;
  }

  :global(html.is-immersive) .collection-section {
    scroll-margin-top: 64px;
  }

  .site-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .collection-main {
    width: calc(100% - 36px);
    padding: 58px 0 80px;
  }

  .collection-toc {
    top: 66px;
    margin: -16px 0 26px;
  }

  .collection-section {
    scroll-margin-top: 126px;
  }

  .collection-main h1 {
    margin-bottom: 18px;
    font-size: 20px;
  }

  .collection-section + .collection-section {
    margin-top: 52px;
  }

  .site-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 14px;
  }

  .site-card h2 {
    font-size: 14px;
  }

  .site-title {
    margin-top: 8px;
    gap: 6px;

    img {
      width: 16px;
      height: 16px;
      flex: 0 0 16px;
    }
  }

}

@media (prefers-reduced-motion: reduce) {
  .collection-toc,
  .toc-link,
  .toc-link::before {
    transition: none;
  }
}

</style>
