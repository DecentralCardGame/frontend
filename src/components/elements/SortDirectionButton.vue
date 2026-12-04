<template>
  <div class="flex flex-col items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-1.5">
    <img
      :src="model ? triangleRed : triangle"
      alt="arrow up"
      class="rotate-0 w-3.5 cursor-pointer opacity-90 transition hover:scale-110 hover:opacity-100"
      @click="model = true"
    >
    <img
      :src="model ? triangle : triangleRed"
      alt="arrow down"
      class="rotate-180 w-3.5 cursor-pointer opacity-90 transition hover:scale-110 hover:opacity-100"
      @click="model = false"
    >
  </div>
</template>
<script lang="ts" setup>
import triangle from "@/assets/figma/Navigation_Triangle.svg";
import triangleRed from "@/assets/figma/Navigation_Triangle_red.svg";

const model = defineModel<boolean>({ required: true });
</script>
