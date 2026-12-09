<template>
  <Teleport to="body">
    <Transition name="lightbox-fade">
      <div
        v-if="modelValue !== null"
        role="dialog"
        aria-modal="true"
        :aria-label="t('lightbox.viewer')"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 touch-none"
        @click.self="close"
        @touchstart.passive="onTouchStart"
        @touchmove.passive="onTouchMove"
        @touchend.passive="onTouchEnd"
      >
        <Transition :name="slideDirection">
          <img
            v-if="currentItem"
            :key="modelValue"
            :src="currentItem.src"
            :alt="
              t('lightbox.photoAlt', {
                current: (modelValue ?? 0) + 1,
                total: items.length,
              })
            "
            class="absolute inset-0 w-full h-full object-contain"
            draggable="false"
          />
        </Transition>

        <button
          ref="closeButton"
          :aria-label="t('common.close')"
          @click="close"
          class="absolute top-4 right-4 w-10 h-10 bg-wood-dark/80 text-parchment rounded-full flex items-center justify-center text-xl leading-none cursor-pointer border-2 border-parchment/50 z-10"
        >
          &times;
        </button>

        <button
          v-if="items.length > 1"
          :aria-label="t('lightbox.prev')"
          @click.stop="navigate(-1)"
          class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-wood-dark/70 text-parchment rounded-full flex items-center justify-center text-xl cursor-pointer border-2 border-parchment/40 z-10 hover:bg-wood-dark/90 transition-colors"
        >
          &#8249;
        </button>

        <button
          v-if="items.length > 1"
          :aria-label="t('lightbox.next')"
          @click.stop="navigate(1)"
          class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-wood-dark/70 text-parchment rounded-full flex items-center justify-center text-xl cursor-pointer border-2 border-parchment/40 z-10 hover:bg-wood-dark/90 transition-colors"
        >
          &#8250;
        </button>

        <div
          class="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10 px-4 text-center"
        >
          <p
            v-if="currentItem?.caption"
            class="text-parchment/90 text-sm max-w-[80vw]"
          >
            {{ currentItem.caption }}
          </p>
          <span class="text-parchment/70 text-sm"
            >{{ modelValue + 1 }} / {{ items.length }}</span
          >
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

export interface LightboxItem {
  src: string;
  caption?: string;
}

const props = defineProps<{
  items: LightboxItem[];
  modelValue: number | null;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: number | null];
}>();

const slideDirection = ref('slide-left');
const closeButton = ref<HTMLButtonElement | null>(null);

const currentItem = computed(() =>
  props.modelValue !== null ? props.items[props.modelValue] : null,
);

function preloadNearby() {
  if (props.modelValue === null || props.items.length <= 1) return;
  for (let offset = -3; offset <= 3; offset++) {
    if (offset === 0) continue;
    const index =
      (props.modelValue + offset + props.items.length) % props.items.length;
    const src = props.items[index]?.src;
    if (src) {
      const img = new Image();
      img.src = src;
    }
  }
}

function close() {
  emit('update:modelValue', null);
}

function navigate(direction: number) {
  if (props.modelValue === null) return;
  const next =
    (props.modelValue + direction + props.items.length) % props.items.length;
  if (next === props.modelValue) return;
  slideDirection.value = direction > 0 ? 'slide-left' : 'slide-right';
  emit('update:modelValue', next);
}

function handleKeydown(event: KeyboardEvent) {
  if (props.modelValue === null) return;
  if (event.key === 'ArrowLeft') navigate(-1);
  else if (event.key === 'ArrowRight') navigate(1);
  else if (event.key === 'Escape') close();
}

let touchStartX = 0;
let touchStartY = 0;
let swiping = false;

function onTouchStart(event: TouchEvent) {
  touchStartX = event.touches[0].clientX;
  touchStartY = event.touches[0].clientY;
  swiping = true;
}

function onTouchMove(event: TouchEvent) {
  if (!swiping) return;
  const dy = Math.abs(event.touches[0].clientY - touchStartY);
  if (dy > 60) swiping = false;
}

function onTouchEnd(event: TouchEvent) {
  if (!swiping) return;
  swiping = false;
  const dx = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) < 50) return;
  const direction = dx < 0 ? 1 : -1;
  slideDirection.value = direction > 0 ? 'slide-left' : 'slide-right';
  navigate(direction);
}

// Lock body scroll and handle keyboard while the viewer is open.
watch(
  () => props.modelValue,
  async (value) => {
    if (value !== null) {
      preloadNearby();
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeydown);
      await nextTick();
      closeButton.value?.focus();
    } else {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeydown);
    }
  },
);

onUnmounted(() => {
  document.body.style.overflow = '';
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<style scoped>
.lightbox-fade-enter-active,
.lightbox-fade-leave-active {
  transition: opacity 0.2s ease;
}

.lightbox-fade-enter-from,
.lightbox-fade-leave-to {
  opacity: 0;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition:
    transform 0.25s ease,
    opacity 0.25s ease;
}

.slide-left-enter-from {
  transform: translateX(60px);
  opacity: 0;
}

.slide-left-leave-to {
  transform: translateX(-60px);
  opacity: 0;
}

.slide-right-enter-from {
  transform: translateX(-60px);
  opacity: 0;
}

.slide-right-leave-to {
  transform: translateX(60px);
  opacity: 0;
}
</style>
