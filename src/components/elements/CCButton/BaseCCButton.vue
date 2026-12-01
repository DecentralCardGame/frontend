<template>
  <div>
    <button
      :disabled="diabled"
      class="inline-flex items-center justify-center rounded-full px-6 text-center text-sm font-semibold tracking-wide shadow-lg shadow-black/30 ring-1 ring-inset ring-white/10 transition duration-150 hover:brightness-110 hover:-translate-y-px active:translate-y-0 active:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:brightness-100"
      :class="[getTextColor(type), getBgColor(type), ...sizeClass]"
      @click="emit('click')"
    >
      <slot />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Color, getBgColor, getTextColor } from "@/components/utils/color";

const emit = defineEmits(["click"]);

const props = withDefaults(
  defineProps<{
    diabled?: boolean
    sizeClass?: string[];
    type?: Color;
  }>(),
  {
    diabled: false,
    sizeClass: () => ["w-72", "h-12"],
    type: Color.YELLOW,
  },
);
</script>
