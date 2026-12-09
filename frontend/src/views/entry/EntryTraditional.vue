<template>
  <div class="trad-root">
    <div class="trad-bg fixed inset-0"></div>

    <div
      class="relative z-10 max-w-md mx-auto px-6 flex items-center justify-center min-h-screen"
    >
      <div class="frame reveal">
        <p class="xi" aria-hidden="true">囍</p>
        <p class="tagline">{{ t('entry.tagline') }}</p>

        <h1 class="names">
          {{ GROOM_KOR_NAME }}
          <span class="dot">&middot;</span>
          {{ BRIDE_KOR_NAME }}
        </h1>

        <div class="rule"><span></span></div>

        <p class="meta">{{ numeric }}</p>
        <p class="meta soft">{{ VENUE_NAME }}</p>

        <nav class="actions">
          <router-link to="/invitation" class="trad-btn">
            {{ t('entry.invitation') }}
          </router-link>
          <router-link to="/gallery" class="trad-btn">
            {{ t('entry.gallery') }}
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import {
  GROOM_KOR_NAME,
  BRIDE_KOR_NAME,
  VENUE_NAME,
} from '../../config/wedding';
import { useWeddingDate } from '../../composables/useWeddingDate';

const { t } = useI18n();
const { numeric } = useWeddingDate();
</script>

<style scoped>
.trad-root {
  --gold: #d9b45e;
  --gold-soft: rgba(217, 180, 94, 0.55);
  --gold-faint: rgba(217, 180, 94, 0.22);
  --cream: #f7e9c8;

  font-family: 'Songti SC', 'STSong', 'Noto Serif SC', 'Source Han Serif SC',
    'SimSun', Georgia, serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.trad-bg {
  background: radial-gradient(
    ellipse at 50% 28%,
    #b02c34 0%,
    #8c1f28 48%,
    #6b131b 78%,
    #520d14 100%
  );
}

.frame {
  position: relative;
  width: 100%;
  max-width: 22rem;
  padding: 44px 26px 36px;
  text-align: center;
  border: 1px solid var(--gold-soft);
}

.frame::before {
  content: '';
  position: absolute;
  inset: 7px;
  border: 1px solid var(--gold-faint);
  pointer-events: none;
}

.xi {
  font-size: 42px;
  line-height: 1;
  color: var(--gold);
  letter-spacing: 0;
  margin-bottom: 20px;
}

.tagline {
  font-size: 11px;
  letter-spacing: 0.3em;
  text-indent: 0.3em;
  color: #e9cd93;
  opacity: 0.85;
  margin-bottom: 22px;
}

.names {
  font-size: 25px;
  letter-spacing: 0.14em;
  color: var(--cream);
  font-weight: 400;
  line-height: 1.5;
}

.dot {
  color: var(--gold);
  margin: 0 0.35em;
}

.rule {
  display: flex;
  justify-content: center;
  margin: 26px 0 22px;
}

.rule span {
  display: block;
  width: 64px;
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    var(--gold-soft),
    transparent
  );
}

.meta {
  font-size: 13px;
  letter-spacing: 0.26em;
  text-indent: 0.26em;
  color: var(--cream);
  opacity: 0.92;
}

.meta.soft {
  margin-top: 8px;
  font-size: 12px;
  letter-spacing: 0.18em;
  opacity: 0.65;
}

.actions {
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trad-btn {
  display: block;
  padding: 11px 0;
  font-size: 13px;
  letter-spacing: 0.24em;
  text-indent: 0.24em;
  color: var(--cream);
  border: 1px solid var(--gold-soft);
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.trad-btn:hover {
  background: rgba(217, 180, 94, 0.14);
  border-color: var(--gold);
}

.trad-btn:active {
  background: rgba(217, 180, 94, 0.22);
}

.reveal {
  animation: trad-reveal 1s cubic-bezier(0.22, 0.61, 0.36, 1) backwards;
}

@keyframes trad-reveal {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
