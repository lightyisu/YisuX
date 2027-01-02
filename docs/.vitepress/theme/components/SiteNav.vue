<template>
  <header
    class="site-nav"
    :class="{ 'is-hidden': isImmersive }"
    :aria-hidden="isImmersive || undefined"
  >
    <div class="site-nav-inner">
      <a href="/" class="site-logo" aria-label="NousFlash 首页">
        <img src="/logo.svg" alt="NousFlash" class="site-logo-img" />
      </a>
      <nav class="site-nav-links" aria-label="主导航">
        <a href="/" :class="{ active: active === 'home' }">首页</a>
        <a href="/vibex" :class="{ active: active === 'vibex' }">VibeX</a>
        <a
          href="https://github.com/lightyisu/yisupower"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub</a
        >
        <button
          type="button"
          class="immersive-btn"
          title="隐藏导航，进入沉浸模式"
          aria-label="隐藏导航，进入沉浸模式"
          :aria-pressed="isImmersive"
          @click="setImmersive(true)"
        >
          <svg
            viewBox="0 0 16 16"
            width="15"
            height="15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M2.5 6V3.5a1 1 0 0 1 1-1H6M10 2.5h2.5a1 1 0 0 1 1 1V6M13.5 10v2.5a1 1 0 0 1-1 1H10M6 13.5H3.5a1 1 0 0 1-1-1V10"
            />
          </svg>
        </button>
      </nav>
    </div>
  </header>

  <Transition name="immersive-fade">
    <button
      v-if="isImmersive"
      type="button"
      class="immersive-exit"
      title="退出沉浸模式 (Esc)"
      aria-label="显示导航，退出沉浸模式"
      @click="setImmersive(false)"
    >
      <svg
        viewBox="0 0 16 16"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path
          d="M6 2.5V5a1 1 0 0 1-1 1H2.5M13.5 6H11a1 1 0 0 1-1-1V2.5M10 13.5V11a1 1 0 0 1 1-1h2.5M2.5 10H5a1 1 0 0 1 1 1v2.5"
        />
      </svg>
    </button>
  </Transition>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineProps<{
  active?: "home" | "page" | "vibex";
}>();

const IMMERSIVE_KEY = "yisux-immersive";
const isImmersive = ref(false);

function setImmersive(next: boolean) {
  isImmersive.value = next;
  document.documentElement.classList.toggle("is-immersive", next);
  try {
    if (next) sessionStorage.setItem(IMMERSIVE_KEY, "1");
    else sessionStorage.removeItem(IMMERSIVE_KEY);
  } catch {
    /* ignore storage errors */
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && isImmersive.value) {
    setImmersive(false);
  }
}

onMounted(() => {
  try {
    isImmersive.value = sessionStorage.getItem(IMMERSIVE_KEY) === "1";
  } catch {
    isImmersive.value = false;
  }
  document.documentElement.classList.toggle("is-immersive", isImmersive.value);
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", handleKeydown);
});
</script>

<style scoped lang="scss">
.site-nav {
  --ink: #050505;
  --muted: #777777;

  position: sticky;
  top: 0;
  z-index: 50;
  height: 72px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  font-family: Arial, "PingFang SC", "Microsoft YaHei", sans-serif;
  transition:
    height 220ms ease,
    opacity 180ms ease 40ms,
    visibility 0s linear 0s;

  &.is-hidden {
    height: 0;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition:
      height 220ms ease,
      opacity 160ms ease,
      visibility 0s linear 220ms;
  }
}

.site-nav-inner {
  width: min(1120px, calc(100% - 64px));
  height: 72px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.site-logo {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  text-decoration: none;
  transition: opacity 150ms ease;

  &:hover {
    opacity: 0.78;
  }
}

.site-logo-img {
  display: block;
  height: 30px;
  width: auto;
}

.site-nav-links {
  display: flex;
  align-items: center;
  gap: 26px;

  a {
    color: var(--muted);
    font-size: 13px;
    line-height: 1;
    text-decoration: none;
    white-space: nowrap;
    transition: color 150ms ease;

    &:hover {
      color: var(--ink);
    }

    &.active {
      color: var(--ink);
      font-weight: 600;
    }
  }
}

.immersive-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition:
    color 150ms ease,
    background-color 150ms ease;

  &:hover {
    color: var(--ink);
    background: rgba(0, 0, 0, 0.05);
  }

  &:focus-visible {
    outline: 1.5px solid var(--ink);
    outline-offset: 2px;
  }
}

.immersive-exit {
  position: fixed;
  top: 21px;
  right: max(32px, calc((100% - 1120px) / 2));
  z-index: 60;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #555555;
  opacity: 0.45;
  cursor: pointer;
  transition:
    opacity 160ms ease,
    color 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease;

  &:hover,
  &:focus-visible {
    opacity: 1;
    color: #050505;
    border-color: rgba(0, 0, 0, 0.18);
    background: rgba(255, 255, 255, 0.96);
  }

  &:focus-visible {
    outline: 1.5px solid #050505;
    outline-offset: 2px;
  }
}

.immersive-fade-enter-active,
.immersive-fade-leave-active {
  transition: opacity 180ms ease;
}

.immersive-fade-enter-from,
.immersive-fade-leave-to {
  opacity: 0;
}

@media (max-width: 720px) {
  .site-nav {
    height: 66px;

    &.is-hidden {
      height: 0;
    }
  }

  .site-nav-inner {
    width: calc(100% - 36px);
    height: 66px;
  }

  .site-logo-img {
    height: 26px;
  }

  .site-nav-links {
    gap: 18px;

    a[href='/'] {
      display: none;
    }
  }

  .immersive-exit {
    top: 18px;
    right: 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav,
  .site-logo,
  .immersive-btn,
  .immersive-exit,
  .immersive-fade-enter-active,
  .immersive-fade-leave-active {
    transition: none;
  }
}
</style>
