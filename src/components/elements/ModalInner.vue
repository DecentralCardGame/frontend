<template>
  <div class="cc-panel overflow-hidden">
    <header class="flex items-center gap-4 border-b border-white/10 px-6 py-4 text-white text-xl font-semibold tracking-tight">
      <p class="grow my-auto">
        {{ heading }}
      </p>
      <button
        class="group rounded-full p-1.5 transition hover:bg-white/10"
        @click="emit('close')"
      >
        <img
          :src="closeImg"
          alt="close"
          class="h-6 w-6 opacity-70 transition group-hover:opacity-100"
        >
      </button>
    </header>
    <div class="p-6 sm:p-8">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import closeImg from "@/assets/figma/close.svg";

const props = withDefaults(
  defineProps<{
    heading: string;
  }>(),
  {
    heading: "Lorem impsum dolor",
  }
);

const emit = defineEmits(["close"]);
</script>
