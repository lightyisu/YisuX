<template>
  <div class="nf-landing">
    <!-- 上半舞台：暖米色网格天空 + 品牌主视觉 -->
    <section class="nf-sky">
      <header class="nf-header">
        <a href="/" class="nf-back" aria-label="返回博客" title="返回博客">
          <svg viewBox="0 0 12 10" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
            <rect x="4" y="0" width="2" height="1" />
            <rect x="3" y="1" width="3" height="1" />
            <rect x="2" y="2" width="3" height="1" />
            <rect x="1" y="3" width="3" height="1" />
            <rect x="0" y="4" width="12" height="2" />
            <rect x="1" y="6" width="3" height="1" />
            <rect x="2" y="7" width="3" height="1" />
            <rect x="3" y="8" width="3" height="1" />
            <rect x="4" y="9" width="2" height="1" />
          </svg>
        </a>
      </header>

      <div class="nf-hero">
        <img src="/logo.svg" alt="NousFlash" class="nf-hero-logo" />
        <h1 class="nf-headline">思维的灵光一闪</h1>
        <p class="nf-lead">
          NousFlash 来自 Hark pro 帮我起的名字，Nous 可以译为心智，Flash 可以指一瞬与快速。
        在众多 AI 给我起的名字中，这个名字看起来既有意义而且书写起来没那么丑。于是我就选择了它。
          <br/>随时随地的构思和创造。
        </p>
      </div>

      <!-- 坐落于地平线上的像素剪影时间轴：左侧 2026 + 斜放 DECK icon，居中 2027 -->
      <div class="nf-horizon-timeline" aria-label="2026 到 2027 时间轴">
        <div class="nf-horizon-past">
          <svg class="nf-horizon-year-svg" viewBox="0 0 380 120" shape-rendering="crispEdges" fill="#16141a" aria-hidden="true">
            <!-- 2 -->
            <rect x="10" y="0" width="60" height="10" />
            <rect x="0" y="10" width="80" height="10" />
            <rect x="0" y="20" width="20" height="20" />
            <rect x="60" y="20" width="20" height="30" />
            <rect x="50" y="50" width="30" height="10" />
            <rect x="40" y="60" width="30" height="10" />
            <rect x="30" y="70" width="30" height="10" />
            <rect x="20" y="80" width="30" height="10" />
            <rect x="10" y="90" width="30" height="10" />
            <rect x="0" y="100" width="80" height="20" />
            <!-- 0 -->
            <rect x="110" y="0" width="60" height="10" />
            <rect x="100" y="10" width="80" height="10" />
            <rect x="100" y="20" width="20" height="80" />
            <rect x="160" y="20" width="20" height="80" />
            <rect x="100" y="100" width="80" height="10" />
            <rect x="110" y="110" width="60" height="10" />
            <!-- 2 -->
            <rect x="210" y="0" width="60" height="10" />
            <rect x="200" y="10" width="80" height="10" />
            <rect x="200" y="20" width="20" height="20" />
            <rect x="260" y="20" width="20" height="30" />
            <rect x="250" y="50" width="30" height="10" />
            <rect x="240" y="60" width="30" height="10" />
            <rect x="230" y="70" width="30" height="10" />
            <rect x="220" y="80" width="30" height="10" />
            <rect x="210" y="90" width="30" height="10" />
            <rect x="200" y="100" width="80" height="20" />
            <!-- 6 -->
            <rect x="310" y="0" width="60" height="10" />
            <rect x="300" y="10" width="80" height="10" />
            <rect x="300" y="20" width="20" height="30" />
            <rect x="300" y="50" width="70" height="10" />
            <rect x="300" y="60" width="80" height="10" />
            <rect x="300" y="70" width="20" height="30" />
            <rect x="360" y="70" width="20" height="30" />
            <rect x="300" y="100" width="80" height="10" />
            <rect x="310" y="110" width="60" height="10" />
          </svg>

          <a
            href="https://f1deck.nousflash.com"
            target="_blank"
            rel="noopener noreferrer"
            class="nf-horizon-icon-link"
            aria-label="打开 F1 Deck（新窗口）"
          >
            <img src="/deck-icon.png" alt="DECK" class="nf-horizon-icon" />
          </a>
        </div>

        <svg class="nf-horizon-year-svg nf-horizon-current" viewBox="0 0 380 120" shape-rendering="crispEdges" fill="#16141a" aria-hidden="true">
          <!-- 2 -->
          <rect x="10" y="0" width="60" height="10" />
          <rect x="0" y="10" width="80" height="10" />
          <rect x="0" y="20" width="20" height="20" />
          <rect x="60" y="20" width="20" height="30" />
          <rect x="50" y="50" width="30" height="10" />
          <rect x="40" y="60" width="30" height="10" />
          <rect x="30" y="70" width="30" height="10" />
          <rect x="20" y="80" width="30" height="10" />
          <rect x="10" y="90" width="30" height="10" />
          <rect x="0" y="100" width="80" height="20" />
          <!-- 0 -->
          <rect x="110" y="0" width="60" height="10" />
          <rect x="100" y="10" width="80" height="10" />
          <rect x="100" y="20" width="20" height="80" />
          <rect x="160" y="20" width="20" height="80" />
          <rect x="100" y="100" width="80" height="10" />
          <rect x="110" y="110" width="60" height="10" />
          <!-- 2 -->
          <rect x="210" y="0" width="60" height="10" />
          <rect x="200" y="10" width="80" height="10" />
          <rect x="200" y="20" width="20" height="20" />
          <rect x="260" y="20" width="20" height="30" />
          <rect x="250" y="50" width="30" height="10" />
          <rect x="240" y="60" width="30" height="10" />
          <rect x="230" y="70" width="30" height="10" />
          <rect x="220" y="80" width="30" height="10" />
          <rect x="210" y="90" width="30" height="10" />
          <rect x="200" y="100" width="80" height="20" />
          <!-- 7 -->
          <rect x="300" y="0" width="80" height="20" />
          <rect x="360" y="20" width="20" height="10" />
          <rect x="350" y="30" width="30" height="10" />
          <rect x="340" y="40" width="30" height="10" />
          <rect x="340" y="50" width="20" height="10" />
          <rect x="330" y="60" width="20" height="20" />
          <rect x="320" y="80" width="20" height="40" />
        </svg>
      </div>
    </section>

    <!-- 下半舞台：全宽 4 段纯色色带（进入时随机配色，点击切换） -->
    <section
      class="nf-sunset"
      role="button"
      tabindex="0"
      :aria-label="`当前配色：${activePalette.name}，点击切换随机配色`"
      @click="shufflePalette"
      @keydown.enter.prevent="shufflePalette"
      @keydown.space.prevent="shufflePalette"
    >
      <div
        v-for="(color, idx) in activePalette.bands"
        :key="idx"
        class="nf-band"
        :style="{ backgroundColor: color, '--band-i': idx }"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from "vue";

interface Palette {
  name: string;
  bands: [string, string, string, string];
}

const PALETTES: Palette[] = [
  {
    name: "Sunset Ember",
    bands: ["#febb1c", "#f57f28", "#ea5f28", "#c82a21"],
  },
  {
    name: "Deep Cobalt",
    bands: ["#7dd3fc", "#38bdf8", "#1d4ed8", "#1e296b"],
  },
  {
    name: "Jade Forest",
    bands: ["#a7f3d0", "#34d399", "#047857", "#064e3b"],
  },
  {
    name: "Twilight Violet",
    bands: ["#ddd6fe", "#a78bfa", "#6d28d9", "#2e1065"],
  },
  {
    name: "Coral Rose",
    bands: ["#fecdd3", "#fb7185", "#e11d48", "#881337"],
  },
  {
    name: "Solar Ochre",
    bands: ["#fde047", "#facc15", "#ca8a04", "#713f12"],
  },
  {
    name: "Nordic Slate",
    bands: ["#cbd5e1", "#94a3b8", "#475569", "#0f172a"],
  },
  {
    name: "Lagoon Teal",
    bands: ["#99f6e4", "#2dd4bf", "#0d9488", "#134e4a"],
  },
  {
    name: "Berry Dusk",
    bands: ["#f5d0fe", "#e879f9", "#a21caf", "#4a044e"],
  },
  {
    name: "Terracotta",
    bands: ["#fed7aa", "#fb923c", "#c2410c", "#431407"],
  },
];

const STORAGE_KEY = "nf-last-palette";
const paletteIndex = ref(0);
const activePalette = computed<Palette>(() => PALETTES[paletteIndex.value]);

function pickDifferentIndex(exclude: number): number {
  if (PALETTES.length <= 1) return 0;
  let next = Math.floor(Math.random() * (PALETTES.length - 1));
  if (next >= exclude) next += 1;
  return next;
}

function savePalette(idx: number) {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(idx));
  } catch {
    /* ignore storage errors */
  }
}

function shufflePalette() {
  const next = pickDifferentIndex(paletteIndex.value);
  paletteIndex.value = next;
  savePalette(next);
}

onMounted(() => {
  let prev = -1;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      const parsed = Number.parseInt(raw, 10);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < PALETTES.length) {
        prev = parsed;
      }
    }
  } catch {
    /* ignore storage errors */
  }
  const chosen =
    prev >= 0 ? pickDifferentIndex(prev) : Math.floor(Math.random() * PALETTES.length);
  paletteIndex.value = chosen;
  savePalette(chosen);
});
</script>

<style scoped lang="scss">
.nf-landing {
  --ink: #16141a;
  --muted: #6e6558;
  --sky-bg: #fffdf7;

  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
  background: var(--sky-bg);
  color: var(--ink);
  font-family: Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ---------- 上半舞台：暖米色网格天空 ---------- */
.nf-sky {
  position: relative;
  overflow: hidden;
  flex: 1 0 68dvh;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  background-color: var(--sky-bg);
  background-image:
    linear-gradient(to right, rgba(214, 195, 162, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(214, 195, 162, 0.22) 1px, transparent 1px);
  background-size: 64px 64px;
  background-position: center bottom;
}

.nf-header {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 20px;
}

.nf-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin-left: -6px;
  border-radius: 8px;
  color: var(--muted);
  text-decoration: none;
  transition:
    color 150ms ease,
    transform 180ms cubic-bezier(0.22, 1, 0.36, 1);

  svg {
    display: block;
    width: 22px;
    height: auto;
  }

  &:hover {
    color: var(--ink);
    transform: translateX(-3px);
  }

  &:focus-visible {
    outline: 1.5px solid var(--ink);
    outline-offset: 2px;
  }
}

.nf-hero {
  flex: 1;
  width: min(760px, calc(100% - 40px));
  margin: 0 auto;
  padding: 20px 0 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.nf-horizon-timeline {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: min(1240px, calc(100% - 48px));
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  line-height: 0;
  z-index: 2;
  pointer-events: none;
}

.nf-horizon-past {
  grid-column: 1;
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: end;
}

.nf-horizon-current {
  grid-column: 2;
  justify-self: center;
}

.nf-horizon-year-svg {
  display: block;
  height: clamp(44px, 7.2vh, 72px);
  width: auto;
  flex: none;
  transform: translateY(25%);
}

.nf-horizon-icon-link {
  justify-self: center;
  display: block;
  flex: none;
  pointer-events: auto;
  cursor: pointer;
  line-height: 0;
  text-decoration: none;
  border-radius: 14px;

  &:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 4px;
  }

  &:hover .nf-horizon-icon,
  &:focus-visible .nf-horizon-icon {
    transform: translateY(8%) rotate(-4deg) scale(1.05);
  }
}

.nf-horizon-icon {
  display: block;
  width: clamp(48px, 8.2vh, 78px);
  height: clamp(48px, 8.2vh, 78px);
  flex: none;
  object-fit: contain;
  transform: translateY(18%) rotate(-9deg);
  filter: drop-shadow(0 6px 14px rgba(22, 20, 26, 0.18));
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
}

.nf-hero-logo {
  display: block;
  height: clamp(34px, 5vw, 54px);
  width: auto;
  margin: 0 0 22px;
}

.nf-headline {
  margin: 0;
  font-size: clamp(28px, 4.2vw, 44px);
  font-weight: 600;
  line-height: 1.18;
  letter-spacing: -0.04em;
  color: var(--ink);
}

.nf-lead {
  width: 100%;
  max-width: 640px;
  margin: 28px auto 0;
  font-family:
    "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC",
    "Heiti SC", sans-serif;
  font-size: clamp(17px, 1.7vw, 20px);
  font-weight: 400;
  line-height: 1.9;
  letter-spacing: 0.01em;
  text-align: left;
  color: var(--ink);
}

/* ---------- 下半舞台：全宽 4 段纯色色带 ---------- */
.nf-sunset {
  position: relative;
  flex: 0 0 32dvh;
  min-height: 176px;
  max-height: 256px;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  cursor: pointer;
  user-select: none;
  outline: none;

  &:focus-visible {
    box-shadow: inset 0 0 0 2px var(--ink);
  }
}

.nf-band {
  position: relative;
  overflow: hidden;
  width: 100%;
  flex: 1 1 0%;
  transition:
    background-color 600ms cubic-bezier(0.22, 1, 0.36, 1),
    flex-grow 380ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 320ms ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.18) 0%,
      rgba(255, 255, 255, 0.06) 60%,
      rgba(255, 255, 255, 0) 100%
    );
    transform: scaleX(0);
    transform-origin: left center;
    transition: transform 440ms cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  &:hover {
    flex-grow: 1.65;
    z-index: 2;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);

    &::before {
      transform: scaleX(1);
    }
  }
}

/* ---------- 刷色入场动画（使用 backwards 避免锁死 hover transform） ---------- */
@keyframes nf-band-curtain {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

@keyframes nf-year-rise {
  from {
    transform: translateY(115%);
  }
  to {
    transform: translateY(25%);
  }
}

@keyframes nf-icon-rise {
  from {
    transform: translateY(115%) rotate(-14deg);
  }
  to {
    transform: translateY(18%) rotate(-9deg);
  }
}

.nf-band {
  transform-origin: left center;
  animation: nf-band-curtain 680ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: calc(var(--band-i) * 85ms);
}

.nf-horizon-past .nf-horizon-year-svg {
  animation: nf-year-rise 560ms cubic-bezier(0.22, 1, 0.36, 1) 220ms backwards;
}

.nf-horizon-icon {
  animation: nf-icon-rise 560ms cubic-bezier(0.22, 1, 0.36, 1) 360ms backwards;
}

.nf-horizon-current {
  animation: nf-year-rise 560ms cubic-bezier(0.22, 1, 0.36, 1) 500ms backwards;
}

@media (max-width: 720px) {
  .nf-header {
    width: calc(100% - 32px);
    height: 62px;
  }

  .nf-hero {
    padding: 14px 0 54px;
  }

  .nf-horizon-timeline {
    width: calc(100% - 32px);
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
  }

  .nf-horizon-past {
    display: contents;
  }

  .nf-horizon-year-svg {
    height: clamp(28px, 7.5vw, 42px);
  }

  .nf-horizon-icon {
    width: clamp(34px, 9vw, 48px);
    height: clamp(34px, 9vw, 48px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .nf-band,
  .nf-band::before,
  .nf-horizon-icon,
  .nf-horizon-year-svg {
    animation: none !important;
    transition: none;
  }

  .nf-horizon-icon-link:hover .nf-horizon-icon,
  .nf-horizon-icon-link:focus-visible .nf-horizon-icon {
    transform: translateY(18%) rotate(-9deg);
  }

  .nf-back {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}
</style>
