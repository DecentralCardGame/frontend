<template>
  <div class="grid grid-cols-4 gap-2">
    <button
      v-for="option in options"
      :key="option.label"
      class="flex flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-[0.7rem] font-semibold uppercase tracking-wider text-white/60 transition hover:bg-white/5 hover:text-white"
      @click="change(option.name)"
    >
      <img
        :src="galleryFilters[option.name] ? option.active : option.inactive"
        class="w-11 sm:w-12"
        :alt="option.name + ' classbutton'"
      >
      {{ option.label }}
    </button>
  </div>
</template>
<script setup lang="ts">
import type { GalleryFilterImageChooserOptions } from "@/components/elements/Gallery/types";
import type { GalleryFilters } from "@/model/GalleryFilters";
import { useGallery } from "@/def-composables/useGallery";

const { galleryFilters } = useGallery();

const change = (name: keyof GalleryFilters) => {
  galleryFilters.value[name] = !galleryFilters.value[name];
};

const props = withDefaults(
  defineProps<{ options: GalleryFilterImageChooserOptions<GalleryFilters> }>(),
  {}
);
</script>
