<template>
  <div class="max-w-md mx-auto px-4 py-6">
    <!-- Album Header -->
    <div class="wooden-panel p-2 mb-6">
      <div class="wooden-panel-inner px-5 py-6 text-center">
        <p class="text-wood-dark/60 text-xs tracking-[0.3em] mb-2">
          WEDDING ALBUM
        </p>
        <h1 class="text-2xl text-secondary">{{ t('gallery.title') }}</h1>
        <p class="text-wood-dark/80 text-sm mt-2">
          {{ t('gallery.subtitle') }}
        </p>
        <div class="stardew-divider my-4"></div>
        <p v-if="photos.length > 0" class="text-wood-dark/60 text-xs">
          {{ t('gallery.count', { n: photos.length }) }}
        </p>
      </div>
    </div>

    <!-- Empty state -->
    <div v-if="photos.length === 0" class="wooden-panel p-2">
      <div class="wooden-panel-inner px-6 py-10 text-center">
        <TwEmoji emoji="🖼️" size="2.5rem" />
        <p class="text-secondary text-base mt-4">
          {{ t('gallery.emptyTitle') }}
        </p>
        <p class="text-wood-dark/70 text-xs mt-3 leading-relaxed break-all">
          {{ t('gallery.emptyHint') }}
        </p>
      </div>
    </div>

    <!-- Photo sections -->
    <section
      v-for="(section, sectionIndex) in sections"
      :key="section.category || sectionIndex"
      class="mb-2"
    >
      <div
        v-if="section.category"
        class="flex items-center gap-3 mb-3 mt-6"
      >
        <span class="text-secondary text-sm tracking-widest uppercase">{{
          section.category
        }}</span>
        <span class="flex-1 stardew-divider"></span>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <button
          v-for="tile in section.tiles"
          :key="tile.photo.path"
          type="button"
          class="gallery-item photo-frame text-left bg-transparent border-none p-0"
          :style="{ animationDelay: `${Math.min(tile.index, 12) * 45}ms` }"
          :aria-label="t('gallery.openAria', { n: tile.index + 1 })"
          @click="openLightbox(tile.index)"
        >
          <div class="parchment-bg p-1.5">
            <div class="border-2 border-wood-dark overflow-hidden bg-wood-dark/10">
              <img
                :src="tile.photo.src"
                :alt="tile.photo.caption || tile.photo.name"
                class="w-full aspect-[3/4] object-cover block"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          </div>
          <p
            v-if="tile.photo.caption"
            class="text-wood-dark/80 text-xs mt-1.5 px-1 leading-snug"
          >
            {{ tile.photo.caption }}
          </p>
        </button>
      </div>
    </section>

    <!-- Footer hint -->
    <p v-if="photos.length > 0" class="text-wood-dark/50 text-xs text-center mt-8">
      {{ t('gallery.hint') }}
    </p>

    <LightboxViewer
      v-model="activeIndex"
      :items="lightboxItems"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import TwEmoji from '../components/TwEmoji.vue';
import LightboxViewer, {
  type LightboxItem,
} from '../components/LightboxViewer.vue';
import { groupGallery } from '../lib/gallery';
import { galleryPhotos as photos } from '../composables/useGalleryPhotos';

const { t } = useI18n();

// Position of each photo in the lightbox sequence, so tiles keep working
// even when a section regroups photos out of the flat order.
const indexByPath = new Map(photos.map((photo, index) => [photo.path, index]));

const sections = groupGallery(photos).map((group) => ({
  category: group.category,
  tiles: group.photos.map((photo) => ({
    photo,
    index: indexByPath.get(photo.path) ?? 0,
  })),
}));

const lightboxItems = computed<LightboxItem[]>(() =>
  photos.map((photo) => ({ src: photo.src, caption: photo.caption })),
);

const activeIndex = ref<number | null>(null);

function openLightbox(index: number) {
  activeIndex.value = index;
}
</script>

<style scoped>
.gallery-item {
  animation: gallery-in 0.45s ease backwards;
}

@keyframes gallery-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.photo-frame {
  transition: transform 0.15s ease;
}

.photo-frame:hover {
  transform: translateY(-2px);
}

.photo-frame:active {
  transform: translateY(1px);
}

.photo-frame img {
  image-rendering: auto;
}
</style>
