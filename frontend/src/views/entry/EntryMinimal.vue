<template>
  <div class="minimal-root">
    <div class="minimal-bg fixed inset-0"></div>

    <div
      class="relative z-10 max-w-md mx-auto px-8 flex flex-col items-center justify-center text-center min-h-screen"
    >
      <p class="eyebrow reveal">THE WEDDING OF</p>

      <h1 class="names reveal" style="animation-delay: 80ms">
        {{ GROOM_ENG_NAME }}
        <span class="amp">&amp;</span>
        {{ BRIDE_ENG_NAME }}
      </h1>

      <p class="hanzi reveal" style="animation-delay: 160ms">
        {{ GROOM_KOR_NAME }} &middot; {{ BRIDE_KOR_NAME }}
      </p>

      <span class="hairline reveal" style="animation-delay: 240ms"></span>

      <p class="date reveal" style="animation-delay: 300ms">{{ numeric }}</p>
      <p class="venue reveal" style="animation-delay: 360ms">
        {{ VENUE_NAME }}
      </p>

      <nav class="links reveal" style="animation-delay: 460ms">
        <router-link to="/invitation" class="link">
          {{ t('entry.invitation') }}
        </router-link>
        <span class="link-sep" aria-hidden="true"></span>
        <router-link to="/gallery" class="link">
          {{ t('entry.gallery') }}
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import {
  GROOM_ENG_NAME,
  BRIDE_ENG_NAME,
  GROOM_KOR_NAME,
  BRIDE_KOR_NAME,
  VENUE_NAME,
} from '../../config/wedding';
import { useWeddingDate } from '../../composables/useWeddingDate';

const { t } = useI18n();
const { numeric } = useWeddingDate();
</script>

<style scoped>
.minimal-root {
  --ink: #221e1a;
  --ink-soft: #6f6862;
  --ink-faint: #9a9086;
  --rule: #dad3c8;
  --paper: #fbf9f5;

  font-family: 'Songti SC', 'STSong', 'Noto Serif SC', 'Source Han Serif SC',
    'SimSun', Georgia, serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.minimal-bg {
  background: var(--paper);
  background-image: radial-gradient(
    ellipse at 50% 38%,
    #ffffff 0%,
    #fbf9f5 45%,
    #f4efe6 100%
  );
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 0.38em;
  text-indent: 0.38em;
  color: var(--ink-faint);
  margin-bottom: 26px;
}

.names {
  font-size: clamp(2.75rem, 13vw, 3.75rem);
  line-height: 1.15;
  letter-spacing: 0.02em;
  color: var(--ink);
  font-weight: 400;
}

.amp {
  font-style: italic;
  font-size: 0.5em;
  color: #b3a697;
  margin: 0 0.25em;
  vertical-align: 0.12em;
}

.hanzi {
  margin-top: 16px;
  font-size: 12px;
  letter-spacing: 0.42em;
  text-indent: 0.42em;
  color: var(--ink-soft);
}

.hairline {
  display: block;
  width: 1px;
  height: 56px;
  background: var(--rule);
  margin: 34px 0;
}

.date {
  font-size: 15px;
  letter-spacing: 0.28em;
  text-indent: 0.28em;
  color: #3a342e;
}

.venue {
  margin-top: 10px;
  font-size: 12px;
  letter-spacing: 0.18em;
  color: #8b8279;
}

.links {
  margin-top: 62px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.link {
  font-size: 13px;
  letter-spacing: 0.26em;
  text-indent: 0.26em;
  color: #3a342e;
  padding-bottom: 4px;
  border-bottom: 1px solid transparent;
  transition:
    border-color 0.25s ease,
    color 0.25s ease;
}

.link:hover {
  border-bottom-color: #3a342e;
}

.link-sep {
  width: 1px;
  height: 12px;
  background: #cfc7bb;
}

.reveal {
  animation: minimal-reveal 0.9s cubic-bezier(0.22, 0.61, 0.36, 1) backwards;
}

@keyframes minimal-reveal {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
