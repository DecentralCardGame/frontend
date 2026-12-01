<template>
  <div>
    <FadeTeaser>
      <div class="px-4 sm:px-6 py-24 flex text-center justify-center">
        <div class="max-w-2xl">
          <p class="text-4xl sm:text-5xl font-bold tracking-tight text-cc-red">
            How To Play
          </p>
          <p class="pt-5 pb-10 text-lg leading-relaxed text-white/65">
            Here are the basics to get start playing. <br>
            Visit our GitBook for advanced information!
          </p>
          <a href="https://crowdcontrol-network.gitbook.io/" target="_blank">
            <BaseCCButton :type="Color.RED"> Open GitBook</BaseCCButton>
          </a>
        </div>
      </div>
    </FadeTeaser>
  </div>
</template>

<script setup lang="ts">
import FadeTeaser from "@/components/elements/FadeTeaser.vue";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import { Color } from "@/components/utils/color";
</script>
