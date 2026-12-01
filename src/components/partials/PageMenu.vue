<template>
  <header
    class="sticky top-0 z-50 border-b border-white/10 bg-[#0b0a0f]/80 text-white backdrop-blur-xl"
  >
    <div class="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6 lg:px-8">
      <router-link
        to="/"
        class="flex shrink-0 items-center"
        @click="closeMenu"
      >
        <img
          class="h-9 w-auto object-contain"
          :src="CCLogo"
          alt="Crowd Control home"
        >
      </router-link>

      <nav class="hidden md:flex items-center gap-1">
        <router-link
          v-for="elem in visibleElems"
          :key="elem.routeName"
          :to="elem.routeName"
          class="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white"
          active-class="!text-white bg-white/10"
        >
          {{ elem.display }}
        </router-link>
      </nav>

      <div class="ml-auto flex items-center gap-4">
        <router-link
          to="/download"
          class="hidden md:inline-flex items-center gap-2 rounded-full bg-cc-yellow px-5 py-2 text-sm font-semibold text-black shadow-lg shadow-cc-yellow/20 transition hover:bg-[#ffd583] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cc-yellow"
        >
          Download game
        </router-link>
        <div class="hidden md:block h-6 w-px bg-white/15" />
        <LoginComponent class="normal-case text-sm" />
        <button
          class="md:hidden -mr-2 rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
          :aria-expanded="menuOpen"
          aria-label="Toggle menu"
          @click="menuOpen = !menuOpen"
        >
          <svg
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2"
          >
            <path
              v-if="menuOpen"
              stroke-linecap="round"
              d="M6 6l12 12M6 18L18 6"
            />
            <path
              v-else
              stroke-linecap="round"
              d="M4 7h16M4 12h16M4 17h16"
            />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="menuOpen"
      class="md:hidden border-t border-white/10 px-6 pb-6 pt-2"
    >
      <nav class="flex flex-col">
        <router-link
          v-for="elem in visibleElems"
          :key="elem.routeName"
          :to="elem.routeName"
          class="rounded-lg px-3 py-3 text-base font-medium text-white/70 hover:bg-white/5 hover:text-white"
          active-class="!text-white bg-white/10"
          @click="closeMenu"
        >
          {{ elem.display }}
        </router-link>
      </nav>
      <router-link
        to="/download"
        class="mt-4 flex justify-center rounded-full bg-cc-yellow px-5 py-3 text-sm font-semibold text-black"
        @click="closeMenu"
      >
        Download game
      </router-link>
    </div>
  </header>
</template>

<script setup lang="ts">
import CCLogo from "@/assets/figma/CCLogo.png";
import { computed, ref } from "vue";
import LoginComponent from "@/components/elements/Login/LoginComponent.vue";
import type { NavigationElement } from "@/components/elements/Navbar/types";
import { useLoggedIn } from "@/def-composables/useLoggedIn";

const { loggedIn } = useLoggedIn();

const elems: NavigationElement[] = [
  { routeName: "/gallery", display: "Gallery" },
  { routeName: "/vote/encounter", display: "Voting", loggedInOnly: true },
  { routeName: "/s", display: "Sets and Boosters" },
  { routeName: "/learn", display: "Learn" },
  { routeName: "/cardCreator", display: "Card Creator" },
];

const visibleElems = computed(() =>
  elems.filter((elem) => !elem.loggedInOnly || loggedIn.value),
);

const menuOpen = ref(false);
const closeMenu = () => {
  menuOpen.value = false;
};
</script>
