<template>
  <div
    class="relative inline-block select-none text-left rounded-lg text-sm font-medium ring-1 ring-inset ring-white/15 transition hover:cursor-pointer hover:ring-white/30"
    :class="[
      ...(isOpen ? ['z-50', '!ring-white/50'] : []),
      getBgColor(type),
      getTextColor(type),
    ]"
    @click="toggleDropdown"
  >
    <div class="py-1.5 px-3 flex items-center gap-2">
      {{ displayButton() }}
      <img
        class="w-3 rotate-180 my-auto opacity-80"
        src="@/assets/figma/Navigation_Triangle.svg"
        alt="navigation triangle"
      >
    </div>
    <ul
      v-if="isOpen"
      class="absolute left-0 z-50 mt-2 min-w-full py-1 rounded-xl border border-white/15 shadow-2xl shadow-black/60 whitespace-nowrap max-h-[50svh] overflow-auto"
      :class="[getBgColor(type)]"
    >
      <li
        v-for="(option, idx) in options"
        :key="idx"
        class="px-3 py-1.5 transition hover:bg-white/10"
        @click="selectOption(option)"
      >
        {{ displayFn(option) }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts" generic="T">
import { ref, watch } from "vue";
import { Color, getBgColor, getTextColor } from "@/components/utils/color";
import { useDropdown } from "@/def-composables/useDropdown";

const model = defineModel<T>();
const isOpen = ref(false);
const thisCounter = ref(0);
const { openCounter, incCounter } = useDropdown();

const props = withDefaults(
  defineProps<{
    options: Array<T>;
    initial?: string;
    displayFn?: (v: T) => string;
    type?: Color;
  }>(),
  {
    options: () => [],
    initial: "?",
    displayFn: (v: T): string => "" + v,
    type: Color.PUSSYRED,
  },
);

const displayButton = () => {
  return typeof model.value !== "undefined"
    ? props.displayFn(model.value)
    : props.initial;
};

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    incCounter();
    thisCounter.value = openCounter.value;
  }
};

watch(openCounter, (cur) => {
  if (cur != thisCounter.value) {
    isOpen.value = false;
  }
});

const selectOption = (option: T) => {
  model.value = option;
};
</script>
