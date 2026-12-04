<template>
  <div class="relative isolate overflow-hidden bg-cc-ink">
    <img
      alt="worm bg"
      class="absolute h-[100%] opacity-60"
      :class="picClassLeft"
      :src="voidWormBg"
    >
    <img
      alt="priest bg"
      class="absolute h-[100%] overflow-hidden opacity-60"
      :class="picClassRight"
      :src="healingPriestBg"
    >
    <div class="h-full w-full absolute z-30 flex justify-center">
      <div class="bg-gradient-to-l from-cc-ink w-[20%] h-[100%]" />
      <div class="bg-cc-ink w-[40%] h-[100%]" />
      <div class="bg-gradient-to-r from-cc-ink w-[20%] h-[100%]" />
    </div>
    <div class="absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-cc-ink to-transparent" />
    <div class="absolute h-full w-full z-30 flex justify-center">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import voidWormBg from "@/assets/figma/VoidWormBG.jpeg";
import healingPriestBg from "@/assets/figma/HealingPriestBG.png";

const props = defineProps<{
  picClassLeft: string | string[];
  picClassRight: string | string[];
}>();
</script>
