<template>
  <div
    class="flex flex-col text-left"
    :class="props.class"
  >
    <input
      v-model="model"
      class="cc-input"
      :placeholder="placeholder"
      :maxlength="maxLength"
    >
    <div class="text-xs pl-1 pt-1.5 space-y-0.5">
      <p class="text-white/45">
        {{ infoText }}
      </p>
      <p class="text-red-400 font-medium">
        {{ errorText }}
      </p>
    </div>
  </div>
</template>
<script lang="ts" setup>
const model = defineModel<string>();

const props = withDefaults(
  defineProps<{ class?: string | string[], placeholder: string; maxLength?: number, infoText?: string, errorText?: string}>(),
  {
    class: "text-white placeholder-white",
    placeholder: "lorem",
    maxLength: 25,
    infoText: undefined,
    errorText: undefined,
  }
);
</script>
