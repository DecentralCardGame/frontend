<template>
  <div class="bg-[#0b0a0f] text-white">
    <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div class="flex flex-col md:grid grid-cols-9 mx-auto text-white">
        <div v-for="(section, index) in sections" :key="index"
          class="flex md:contents"
          :class="{ 'flex-row-reverse': index%2==0 }">
          <!-- left -->
          <div v-if="index%2==0"
            class="w-full col-start-1 col-end-5 my-3 ml-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 transition duration-300 hover:border-cc-red/50 hover:bg-white/[0.06] md:text-right">
            <h3 class="mb-3 text-lg font-semibold tracking-tight text-white"> {{ section.title }} </h3>
            <p class="text-sm leading-relaxed text-white/65">
              <ul class="space-y-1">
                <li v-for="element in section.description" :key="element">
                  {{ element }}
                </li>
              </ul>
            </p>
          </div>
          <div v-if="index%2==0"
            class="col-start-5 col-end-6 md:mx-auto relative mr-4 sm:mr-8 shrink-0">
            <div class="h-full w-6 flex items-center justify-center">
              <div class="h-full w-px bg-white/15 pointer-events-none"></div>
            </div>
            <div class="w-6 h-6 absolute top-1/2 -mt-3 rounded-full bg-cc-red ring-4 ring-[#0b0a0f]">
              <div v-if="index==CCmarkerPos"
                class="bg-cc-yellow h-6 w-6 rounded-full ring-2 ring-cc-yellow/40 ring-offset-2 ring-offset-[#0b0a0f] flex items-center justify-center p-1">
                <img src="/src/assets/figma/CCLogoSmallInvert.png" alt="check">
              </div>
            </div>
          </div>
          <!-- right -->
          <div v-if="index%2==1"
            class="col-start-5 col-end-6 mr-4 sm:mr-8 md:mx-auto relative shrink-0">
            <div class="h-full w-6 flex items-center justify-center">
              <div class="h-full w-px bg-white/15 pointer-events-none"></div>
            </div>
            <div class="w-6 h-6 absolute top-1/2 -mt-3 rounded-full bg-cc-red ring-4 ring-[#0b0a0f]">
              <div v-if="index==CCmarkerPos"
                class="bg-cc-yellow h-6 w-6 rounded-full ring-2 ring-cc-yellow/40 ring-offset-2 ring-offset-[#0b0a0f] flex items-center justify-center p-1">
                <img src="/src/assets/figma/CCLogoSmallInvert.png" alt="check">
              </div>
            </div>
          </div>
          <div v-if="index%2==1"
            class="w-full col-start-6 col-end-10 my-3 mr-auto rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 transition duration-300 hover:border-cc-red/50 hover:bg-white/[0.06]">
            <h3 class="mb-3 text-lg font-semibold tracking-tight text-white">{{ section.title }}</h3>
            <p class="text-sm leading-relaxed text-white/65">
              <ul class="space-y-1">
                <li v-for="element in section.description" :key="element">
                  {{ element }}
                </li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="h-px bg-white/5">
    </div>
  </div>
</template>

<script>
import BulletList from "@/components/elements/BulletList.vue";

export default {
  name: "RoadmapPage",
  components: { BulletList },
  data() {
    return {
      CCmarkerPos: 2,
      sections: [
      {
        title: "2026 - Cambrian Explosion",
        description: [
              "Release of new sets via set election",
              "More games are added and use:",
              " • Automatic balancing.",
              " • User created game items.",
              " • User created maps.",
              " • User created campaigns."]
      },
      {
        title: "2025 - The Crowd is in Control",
        description: [
              "Incentivized Testnet",
              "Mainnet Launch",
              "Game client is taken to the next level",
              "Players can create their own dungeons/adventures.",
              "Players wrap their own stories into campaigns.",
              ]
      },
      {
        title: "2024 - The Revolution unfolds",
        description: [
              'Blockchain-ready game client is playable.',
              'Startup tests for the Mainnet.',
              'The alpha set + starter decks are finalized.',
              'Players have created their own decks.',
              'Public Play Togethers.',
              'More Airdrops to contributors.']
      },
      {
        title: "2023 - The Revolution starts",
        description: [
              "Airdrop to several groups.",
              "Real users test the gameclient.",
              "The alpha set + starter decks."]
      },
      {
        title: "2022 - The Crowd gets angry",
        description: [
              'Cards are created with the Card Creator.',
              'Public testnet goes live.',
              'Manage cards on the blockchain.',
              'Buff/nerf mechanics via blockchain.']
      },
      {
        title: "2021 - First Prototypes",
        description: [
              "The game mechanics are working.",
              "First game prototype in Unity.",
              "Blockchain testnet is working."]
      },
      {
        title: "2020 - Cosmos & Unity Tech",
        description: [
              "We pick and develop with Cosmos tech stack.",
              "This means no fee. Full control over chain.",
              "We pick Unity for the game engine."
        ]
      },
      {
        title: "2019 - The Beginning",
        description: [
              "First concepts are evaluated.",
              "How to prevent users destroying a game?",
              "How can we revolutionize card games"
              ]
      }]
    };
  },
  mounted() {},
};
</script>
