<template>
  <div class="border-t border-white/10 bg-cc-ink text-white font-normal">
    <div
      class="pt-10 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/50"
    >
      <button
        class="group inline-flex flex-col items-center gap-2 rounded-full px-4 py-2 transition hover:text-white"
        @click="scrollup"
      >
        <div class="flex justify-evenly">
          <img
            :src="triangle"
            alt="navigation triangle"
            class="w-3 opacity-60 transition group-hover:-translate-y-0.5 group-hover:opacity-100"
          >
        </div>
        <div class="flex justify-evenly">
          GO BACK TO TOP
        </div>
      </button>
    </div>

    <div
      class="mx-auto flex max-w-7xl flex-row flex-wrap justify-evenly gap-x-16 px-6 py-12 text-sm text-white/60 lg:px-8"
    >
      <div class="p-5 flex-row space-y-3 [&_a:hover]:text-white [&_a]:transition">
        <div class="pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
          Pages
        </div>
        <div>
          <router-link :to="{ name: 'Gallery' }">
            Gallery
          </router-link>
        </div>
        <div>
          <router-link :to="{ name: 'Sets' }">
            Sets and Boosters
          </router-link>
        </div>
        <div>
          <a href="https://crowdcontrol-network.gitbook.io/" target="_blank"> GitBook </a>
        </div>
        <div>
          <router-link :to="{ name: 'Team' }">
            About
          </router-link>
        </div>
        <div>
          <router-link :to="{ name: 'Roadmap' }">
            Roadmap
          </router-link>
        </div>
        <div>
          <router-link :to="{ name: 'Whitepaper' }">
            Whitepaper
          </router-link>
        </div>
        <div>
          <router-link :to="{ name: 'Imprint' }">
            Imprint
          </router-link>
        </div>
      </div>

      <div class="p-5 flex flex-col space-y-3 [&_a:hover]:text-white [&_a]:transition">
        <div class="pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
          Social
        </div>

        <a href="https://discord.gg/ZKKbhUs" target="_blank">
          <div class="flex flex-row space-x-2 items-center">
            <div>
              <picture>
                <source
                  type="image/webp"
                  srcset="@/assets/icon/discord.webp"
                >
                <source
                  type="image/png"
                  srcset="@/assets/icon/discord.png"
                >
                <img
                  src="@/assets/icon/discord.png"
                  class="inline max-h-4 opacity-70"
                  alt="Discord logo"
                >
              </picture>
            </div>
            <div>Discord</div>
          </div>
        </a>

        <a href="https://twitter.com/CrowdControlNet" target="_blank">
          <div class="flex flex-row space-x-2 items-center">
            <div>
              <picture>
                <source
                  type="image/png"
                  srcset="@/assets/icon/twitter-x.svg"
                >
                <source
                  type="image/png"
                  srcset="@/assets/icon/twitter-x.png"
                >
                <img
                  src="@/assets/icon/twitter-x.png"
                  class="inline max-h-4 opacity-70"
                  alt="Twitter X logo"
                >
              </picture>
            </div>
            <div>Twitter</div>
          </div>
        </a>

        <a href="https://github.com/DecentralCardGame" target="_blank">
          <div class="flex flex-row space-x-2 items-center">
            <div>
              <picture>
                <source
                  type="image/webp"
                  srcset="@/assets/icon/github.webp"
                >
                <source
                  type="image/png"
                  srcset="@/assets/icon/github.png"
                >
                <img
                  src="@/assets/icon/github.png"
                  class="inline max-h-4 opacity-70"
                  alt="Github logo"
                >
              </picture>
            </div>
            <div>Github</div>
          </div>
        </a>

        <a href="https://t.me/DecentralCardNetwork" target="_blank">
          <div class="flex flex-row space-x-2 items-center">
            <div>
              <picture>
                <source
                  type="image/svg"
                  srcset="@/assets/icon/telegram.png"
                >
                <img
                  src="@/assets/icon/telegram.png"
                  class="inline max-h-4 opacity-70"
                  alt="Github logo"
                >
              </picture>
            </div>
            <div>Telegram</div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import triangle from "@/assets/figma/Navigation_Triangle.svg";

function scrollup() {
  window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
}
</script>
