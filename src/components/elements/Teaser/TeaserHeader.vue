<template>
  <div class="flex flex-col text-center justify-center px-6">
    <h2
      class="text-4xl sm:text-5xl font-bold tracking-tight"
      :class="headingClass"
    >
      <slot name="heading" />
    </h2>
    <div class="mx-auto max-w-2xl pt-5 text-lg leading-relaxed text-white/65">
      <slot name="content" />
    </div>
  </div>
</template>
<script setup lang="ts">
const props = defineProps<{ headingClass: string[] | string }>();
</script>
