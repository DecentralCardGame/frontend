<template>
  <router-link
    :to="{ name: 'UserView', params: { id: safeAddr } }"
    class="relative group inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-xs text-white/80 transition hover:border-cc-yellow/40 hover:text-white"
  >
    {{ shortenedAddr }}
    <div
      class="absolute left-0 top-full z-10 mt-2 w-max max-w-[18rem] break-all invisible group-hover:visible rounded-lg border border-white/10 bg-cc-surface px-3 py-2 font-mono text-xs text-white/80 shadow-xl shadow-black/40"
    >
      {{ safeAddr }}
    </div>
  </router-link>
</template>
<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    addr: string;
  }>(),
  {
    addr: "none",
  }
);

const safeAddr = computed(() => {
  return props.addr ? props.addr : "none";
});

const shortenedAddr = computed(() => {
  const len = safeAddr.value.length;
  return len > 11
    ? safeAddr.value.slice(0, 5) + "..." + safeAddr.value.slice(len - 5, len)
    : safeAddr;
});
</script>
