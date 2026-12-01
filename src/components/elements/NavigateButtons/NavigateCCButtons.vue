<template>
  <div class="flex flex-row gap-1">
    <button
      v-if="!start"
      class="flex items-center justify-center rounded-full p-0.5 opacity-80 transition hover:bg-white/10 hover:opacity-100 active:invert"
      @click="emit('backward')"
    >
      <img
        src="@/assets/figma/Navigation_Triangle.svg"
        alt="navigation triangle"
        class="w-3 -rotate-90"
      >
    </button>
    <button
      v-if="!end"
      class="flex items-center justify-center rounded-full p-0.5 opacity-80 transition hover:bg-white/10 hover:opacity-100 active:invert"
      @click="emit('forward')"
    >
      <img
        src="@/assets/figma/Navigation_Triangle.svg"
        alt="navigation triangle"
        class="w-3 rotate-90"
      >
    </button>
  </div>
</template>

<script setup lang="ts">

const emit = defineEmits(['forward', 'backward']);

const props = withDefaults(
  defineProps<{
    start: boolean;
    end: boolean;
  }>(),
  {
    start: false,
    end: false,
  }
);

</script>
