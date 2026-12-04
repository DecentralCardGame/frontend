<template>
  <div>
    <ul class="space-y-2">
      <li
        v-for="(line, index) in text"
        :key="index"
        :class="{ filled: type[index] === 'filled' }"
        class="relative pl-5 leading-relaxed text-white/70 before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:border before:border-cc-yellow before:content-[''] [&.filled]:before:bg-cc-yellow"
      >
        {{ line }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: "BulletList",
  props: {
    text: {
      type: Array,
      default() {
        return [];
      },
    },
    type: {
      type: Array,
      default() {
        return [];
      },
    },
  },
  data() {
    return {};
  },
  mounted() {},
  methods: {},
};
</script>
