<template>
  <div
    class="max-w-md mx-auto px-4 flex flex-col items-center min-h-screen pt-[6vh] pb-4"
  >
    <!-- Title Sign -->
    <div class="wooden-panel p-3 w-full max-w-sm">
      <div class="wooden-panel-inner px-6 py-5 text-center">
        <p class="text-wood-dark/70 text-sm tracking-[0.3em] mb-2">WEDDING</p>
        <div class="stardew-divider my-2"></div>
        <h1 class="text-2xl sm:text-3xl text-secondary leading-snug">
          {{ GROOM_ENG_NAME }}
          <span class="text-wood-dark/60 text-lg mx-1">&amp;</span>
          {{ BRIDE_ENG_NAME }}
        </h1>
        <div class="stardew-divider my-2"></div>
        <p class="text-wood-dark text-base mt-2">{{ weddingDate }}</p>
        <p class="text-wood-dark/80 text-sm mt-1">
          {{ weddingDay }} {{ weddingTime }}
        </p>
        <p class="text-wood-dark/80 text-sm mt-1">{{ VENUE_NAME }}</p>
        <div class="stardew-divider my-3"></div>
        <p class="text-wood-dark/60 text-xs tracking-[0.25em] entry-fade">
          {{ t('entry.prompt') }}
        </p>
      </div>
    </div>

    <!-- Fork -->
    <div class="flex-1 min-h-[3vh]"></div>

    <div class="w-full max-w-sm grid grid-cols-2 gap-3">
      <router-link
        v-for="(door, index) in doors"
        :key="door.path"
        :to="door.path"
        class="sign-link block entry-fade"
        :style="{ animationDelay: `${120 + index * 110}ms` }"
      >
        <div class="wooden-panel p-1.5 h-full">
          <div
            class="wooden-panel-inner flex flex-col items-center justify-center gap-1 px-2 py-4 h-full"
          >
            <TwEmoji :emoji="door.emoji" size="2rem" />
            <p class="text-secondary text-base leading-tight text-center">
              {{ t(door.label) }}
            </p>
            <p class="text-wood-dark/50 text-[10px] tracking-[0.2em]">
              {{ door.subtitle }}
            </p>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import TwEmoji from '../../components/TwEmoji.vue';
import {
  GROOM_ENG_NAME,
  BRIDE_ENG_NAME,
  VENUE_NAME,
} from '../../config/wedding';
import { useWeddingDate } from '../../composables/useWeddingDate';

const { t } = useI18n();
const {
  date: weddingDate,
  day: weddingDay,
  time: weddingTime,
} = useWeddingDate();

const doors = [
  {
    path: '/invitation',
    emoji: '💌',
    label: 'entry.invitation',
    subtitle: 'INVITATION',
  },
  {
    path: '/gallery',
    emoji: '📸',
    label: 'entry.gallery',
    subtitle: 'ALBUM',
  },
];
</script>

<style scoped>
.entry-fade {
  animation: entry-fade 0.5s ease backwards;
}

@keyframes entry-fade {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.sign-link {
  transition: transform 0.15s ease;
}

.sign-link:hover {
  transform: translateY(-2px);
}

.sign-link:active {
  transform: translateY(1px);
}
</style>
