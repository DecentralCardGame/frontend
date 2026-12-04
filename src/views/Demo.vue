<template>
  <div class="LogoBox flex text-center justify-center bg-cover bg-center px-4 py-24 sm:py-32 text-white">
    <div class="flex w-full max-w-md flex-col items-center gap-3 rounded-2xl border border-white/10 bg-[#0b0a0f]/80 p-6 sm:p-10 backdrop-blur">
      <img
        :src="logoBig"
        alt="big cc logo"
        class="w-full max-w-sm"
      >
      <p class="pb-4 text-lg text-white/70">
        A collectible card game made by players.
      </p>
      <BaseCCButton
        :type="Color.YELLOW"
        @click="() => console.log('abc')"
      >
        CREATE CARDS
      </BaseCCButton>
      <br>
      <BaseCCButton :type="Color.RED">
        CREATE CARDS
      </BaseCCButton>
      <br>
      <BaseCCButton :type="Color.BLACK">
        CREATE CARDS
      </BaseCCButton>
      <br>
      <BaseCCButton :type="Color.WHITE">
        CREATE CARDS
      </BaseCCButton>
      <br>
      <BaseCCButton :type="Color.PUSSYRED">
        hmm
      </BaseCCButton>
      <br>
      <BaseCCButton :type="Color.TEAL">
        <router-link to="/">
          Go to Home
        </router-link>
      </BaseCCButton>
      <br>
      <Dropdown
        v-model="test"
        :options="['yes', 'nein', 'vllt', 'nur ficken']"
      />
      <br>
      <br>
      <Dropdown
        v-model="test"
        :options="['yes', 'nein', 'vllt', 'nur ficken']"
        :display-fn="(v) => 'hmm: ' + v"
        :type="Color.RED"
        @update:model-value="console.log"
      />
      <br>
      <br>
      <p class="text-white/70">
        {{ test }}
      </p>
      <br>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type Ref } from "vue";
import logoBig from "@/assets/figma/LogoBig.png";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import Dropdown from "@/components/elements/Dropdown/Dropdown.vue";
import { Color } from "@/components/utils/color";

const test: Ref<string> = ref("");
</script>

<style lang="scss">
.LogoBox {
  background-image: url("@/assets/figma/LandingPageBackground/LandingBackground-thicc.jpeg");
}
</style>
