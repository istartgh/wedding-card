<template>
  <div class="cine-root">
    <div class="cine-bg fixed inset-0" :style="bgStyle"></div>
    <div class="cine-scrim fixed inset-0"></div>

    <div
      class="relative z-10 max-w-md mx-auto px-7 flex flex-col justify-end min-h-screen pb-14 pt-24"
    >
      <p class="eyebrow reveal">WEDDING INVITATION</p>

      <h1 class="names reveal" style="animation-delay: 120ms">
        {{ GROOM_ENG_NAME }}
        <span class="amp">&amp;</span>
        {{ BRIDE_ENG_NAME }}
      </h1>

      <p class="meta reveal" style="animation-delay: 220ms">
        {{ numeric }} <span class="meta-sep">&middot;</span> {{ VENUE_NAME }}
      </p>

      <nav class="actions reveal" style="animation-delay: 320ms">
        <router-link to="/invitation" class="cine-btn primary">
          {{ t('entry.invitation') }}
        </router-link>
        <router-link to="/gallery" class="cine-btn ghost">
          {{ t('entry.gallery') }}
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import {
  GROOM_ENG_NAME,
  BRIDE_ENG_NAME,
  VENUE_NAME,
  MAIN_PHOTO_URL,
} from '../../config/wedding';
import { useWeddingDate } from '../../composables/useWeddingDate';
import { galleryCover } from '../../composables/useGalleryPhotos';

const { t } = useI18n();
const { numeric } = useWeddingDate();

// Fall back to the first album photo, then to a plain gradient.
const cover = MAIN_PHOTO_URL || galleryCover;

const bgStyle = computed(() =>
  cover
    ? {
        backgroundImage: `url("${cover}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        backgroundImage:
          'radial-gradient(ellipse at 30% 20%, #4a4038 0%, #2a2521 45%, #14110f 100%)',
      },
);
</script>

<style scoped>
.cine-root {
  --cream: #f6f1e8;

  font-family: 'Songti SC', 'STSong', 'Noto Serif SC', 'Source Han Serif SC',
    'SimSun', Georgia, serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.cine-bg {
  animation: cine-zoom 18s ease-out both;
}

.cine-scrim {
  background: linear-gradient(
    to top,
    rgba(10, 8, 7, 0.9) 0%,
    rgba(10, 8, 7, 0.55) 34%,
    rgba(10, 8, 7, 0.15) 62%,
    rgba(10, 8, 7, 0.5) 100%
  );
}

.eyebrow {
  font-size: 10px;
  letter-spacing: 0.42em;
  text-indent: 0.42em;
  color: rgba(246, 241, 232, 0.72);
  margin-bottom: 14px;
}

.names {
  font-size: clamp(2.1rem, 10.5vw, 2.9rem);
  line-height: 1.2;
  letter-spacing: 0.03em;
  color: var(--cream);
  font-weight: 400;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.45);
}

.amp {
  font-style: italic;
  font-size: 0.5em;
  color: rgba(246, 241, 232, 0.7);
  margin: 0 0.22em;
  vertical-align: 0.14em;
}

.meta {
  margin-top: 14px;
  font-size: 12.5px;
  letter-spacing: 0.16em;
  color: rgba(246, 241, 232, 0.8);
}

.meta-sep {
  margin: 0 0.5em;
  color: rgba(246, 241, 232, 0.45);
}

.actions {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cine-btn {
  display: block;
  padding: 13px 0;
  text-align: center;
  font-size: 13px;
  letter-spacing: 0.24em;
  text-indent: 0.24em;
  border-radius: 2px;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    color 0.25s ease;
}

.cine-btn.primary {
  background: var(--cream);
  color: #1c1815;
}

.cine-btn.primary:hover {
  background: #ffffff;
}

.cine-btn.ghost {
  color: var(--cream);
  border: 1px solid rgba(246, 241, 232, 0.45);
  backdrop-filter: blur(4px);
  background: rgba(255, 255, 255, 0.06);
}

.cine-btn.ghost:hover {
  background: rgba(255, 255, 255, 0.14);
  border-color: rgba(246, 241, 232, 0.8);
}

.reveal {
  animation: cine-reveal 1.1s cubic-bezier(0.22, 0.61, 0.36, 1) backwards;
}

@keyframes cine-reveal {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes cine-zoom {
  from {
    transform: scale(1.06);
  }
  to {
    transform: scale(1);
  }
}
</style>
