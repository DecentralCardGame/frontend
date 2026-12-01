<template>
  <div class="flex items-center">
    <input
      v-model="model"
      type="checkbox"
      class="h-4 w-4 rounded border-white/25 bg-white/5 text-cc-yellow focus:ring-2 focus:ring-cc-yellow/30 focus:ring-offset-0"
    >
    <p class="ml-2.5 inline-block text-sm text-white/80">
      <slot />
    </p>
  </div>
</template>
<script setup lang="ts">
const model = defineModel<boolean>();
</script>
