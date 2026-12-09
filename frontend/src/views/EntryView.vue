<template>
  <component :is="activeComponent" />
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { ENTRY_STYLE, ENTRY_STYLES, type EntryStyle } from '../config/entry';
import EntryStardew from './entry/EntryStardew.vue';
import EntryMinimal from './entry/EntryMinimal.vue';
import EntryTraditional from './entry/EntryTraditional.vue';
import EntryCinematic from './entry/EntryCinematic.vue';

const components = {
  stardew: EntryStardew,
  minimal: EntryMinimal,
  traditional: EntryTraditional,
  cinematic: EntryCinematic,
};

const route = useRoute();

// `?v=minimal` previews a design; guests get `ENTRY_STYLE` from config.
const activeComponent = computed(() => {
  const preview = String(route.query.v ?? '') as EntryStyle;
  const style = ENTRY_STYLES.includes(preview) ? preview : ENTRY_STYLE;
  return components[style];
});
</script>
