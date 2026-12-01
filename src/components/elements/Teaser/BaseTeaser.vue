<template>
  <div class="relative isolate overflow-hidden bg-cc-ink">
    <img
      alt="boars bg"
      class="absolute w-full mt-[-35%] opacity-35"
      :class="picClass"
      :src="boars"
    >
    <div class="absolute inset-0 z-20 bg-gradient-to-b from-cc-ink/40 via-cc-ink/30 to-cc-ink" />
    <div class="absolute h-full w-full z-30 flex justify-center">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import boars from "@/assets/figma/Boars.jpeg";

const props = defineProps<{
  picClass: string | string[];
}>();
</script>
