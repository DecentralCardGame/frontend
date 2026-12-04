<template>
  <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-white/20">
    <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
      <slot name="heading" />
    </h2>
    <p class="mt-3 text-white/85 leading-relaxed">
      <slot name="body" />
    </p>
  </div>
</template>