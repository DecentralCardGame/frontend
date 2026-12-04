<template>
  <div
    class="bg-white/5"
    :class="[
      'overflow-hidden',
      'rounded-full',
      'w-' + props.size,
      'h-' + props.size,
    ]"
  >
    <img
      :src="src"
      class="h-full w-full object-cover object-top"
      :alt="alt"
    >
  </div>
</template>
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    src: any;
    size: number | string;
    alt: string;
  }>(),
  {
    src: {},
    size: 64,
    alt: "Profile Pic",
  }
);
</script>
