<template>
  <div class="fixed inset-0 z-50 flex h-[100vh] w-full overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
    <ModalInner
      :class="['z-100', 'm-auto'].concat(props.class)"
      :heading="heading"
      @close="emit('close')"
    >
      <slot />
    </ModalInner>
  </div>
</template>
<script setup lang="ts">
import ModalInner from "@/components/elements/ModalInner.vue";

const props = withDefaults(
  defineProps<{
    heading: string;
    class: string[] | string;
  }>(),
  {
    heading: "Lorem impsum dolor",
    class: () => [],
  }
);

const emit = defineEmits(["close"]);
</script>
