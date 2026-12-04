<template>
  <div
    class="flex flex-row flex-wrap gap-1 border-y border-white/10 bg-white/[0.02] px-4 py-3 text-sm text-white max-md:flex-col"
    :class="[...props.class]"
  >
    <template
      v-for="elem in elems"
      :key="elem.display"
    >
      <router-link
        v-if="!elem.loggedInOnly || (elem.loggedInOnly && loggedIn)"
        :active-class="elemActiveClass"
        :class="elemClass"
        :to="elem.routeName"
        class="rounded-full font-medium text-white/60 transition hover:bg-white/5 hover:text-white"
      >
        {{ elem.display }}
      </router-link>
    </template>
  </div>
</template>
<script lang="ts" setup>
import type { NavigationElement } from "@/components/elements/Navbar/types";
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { Color, getBgColor, getTextColor } from "@/components/utils/color";

const { loggedIn } = useLoggedIn();

const props = withDefaults(
  defineProps<{
    elems: NavigationElement[];
    class?: string[];
    elemClass?: string | string[];
    elemActiveClass?: string;
    type?: Color;
  }>(),
  {
    class: () => ["justify-center"],
    elemClass: "px-4 py-2",
    elemActiveClass: "!text-white bg-white/10",
    type: Color.RED,
  },
);
</script>
