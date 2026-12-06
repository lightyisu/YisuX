<template>
  <div class="collection-page">
    <header class="collection-nav">
      <a class="back-link pill-dark" href="/">返回博客 <span aria-hidden="true">↗</span></a>
    </header>

    <main class="collection-main">
      <section class="collection-section">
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
            <p class="site-meta">claude.dev</p>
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
            <p class="site-meta">qwen.ai/research</p>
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
            <p class="site-meta">lobste.rs</p>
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
            <p class="site-meta">news.ycombinator.com</p>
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
            <p class="site-meta">developers.openai.com</p>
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
            <p class="site-meta">mistral.ai</p>
          </a>
        </article>
        </div>
      </section>

      <section class="collection-section">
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
              <p class="site-meta">freeegg.top</p>
            </a>
          </article>
        </div>
      </section>

      <section class="collection-section">
        <h1>Pages Design</h1>

        <div class="site-grid" aria-label="文章收藏列表">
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
              <p class="site-meta">chloemaillot.fr</p>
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
              <p class="site-meta">motion.dev</p>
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
              <p class="site-meta">recent.design</p>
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
              <p class="site-meta">toolcraft.sh</p>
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
              <p class="site-meta">pinui.xyz</p>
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
              <p class="site-meta">bencho.dev</p>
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
              <p class="site-meta">vibrant.design</p>
            </a>
          </article>
        </div>
      </section>
    </main>

  </div>
</template>

<script setup lang="ts">
import SiteCover from "./SiteCover.vue";

const faviconUrl = (url: string) =>
  `https://deck.mcl39.com/favicon?url=${encodeURIComponent(url)}`;

const claudeFavicon = faviconUrl("https://claude.dev/");
const qwenFavicon = faviconUrl("https://qwen.ai/research");
const lobstersFavicon = faviconUrl("https://lobste.rs/");
const hackerNewsFavicon = faviconUrl("https://news.ycombinator.com/");
const openaiBuildingAgentsFavicon = faviconUrl("https://developers.openai.com/");
const mistralFavicon = faviconUrl("https://mistral.ai/");
const freeEggFavicon = faviconUrl("https://freeegg.top/");
const designingWaitFavicon = faviconUrl(
  "https://chloemaillot.fr/",
);
const motionFavicon = faviconUrl("https://motion.dev/");
const recentFavicon = faviconUrl("https://recent.design/");
const toolcraftFavicon = faviconUrl("https://toolcraft.sh/");
const pinUiFavicon = faviconUrl("https://www.pinui.xyz/");
const benchoFavicon = faviconUrl("https://bencho.dev/");
const vibrantFavicon = faviconUrl("https://vibrant.design/");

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
  min-height: 100vh;
  color: var(--ink);
  background: var(--paper);
  font-family: Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
}

.collection-nav {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 32px;
}

.collection-main {
  width: min(1120px, calc(100% - 64px));
  margin: 0 auto;
  padding: 82px 0 120px;
}

.collection-main h1 {
  margin: 0 0 52px;
  font-size: clamp(26px, 2.5vw, 34px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.04em;
}

.collection-section + .collection-section {
  margin-top: 104px;
}

.site-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}

.site-card {
  min-width: 0;

  a {
    display: block;
    color: var(--ink);
    text-decoration: none;
  }

  h2 {
    margin: 0;
    font-size: clamp(20px, 2vw, 25px);
    font-weight: 500;
    line-height: 1.25;
    letter-spacing: -0.035em;
  }
}

.site-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 20px;

  img {
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
    object-fit: contain;
  }
}

.site-meta {
  margin: 22px 0 0;
  color: #777;
  font-size: 16px;
  line-height: 1.4;
}

.site-card a:hover :deep(.cover-frame) {
  opacity: 0.9;
  transform: scale(0.99);
}

@media (max-width: 900px) {
  .site-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .collection-nav {
    height: 66px;
    padding: 0 18px;
  }

  .collection-main {
    width: calc(100% - 36px);
    padding: 58px 0 80px;
  }

  .collection-main h1 {
    margin-bottom: 34px;
    font-size: 28px;
  }

  .collection-section + .collection-section {
    margin-top: 76px;
  }

  .site-grid {
    grid-template-columns: 1fr;
    gap: 58px;
  }

  .site-card {
    max-width: 320px;
  }

  .site-card h2 { font-size: 22px; }
  .site-title { margin-top: 16px; }

  .site-meta {
    margin-top: 14px;
    font-size: 14px;
  }

}

</style>
