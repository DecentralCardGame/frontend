<template>
  <div class="bg-[#0b0a0f] text-white antialiased overflow-hidden">
    <!-- Hero -->
    <section class="relative isolate overflow-hidden min-h-[42rem] lg:min-h-[48rem] flex items-center">
      <img
        alt=""
        aria-hidden="true"
        :src="landingBackground"
        class="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      >
      <div
        class="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0a0f] from-0% via-[#0b0a0f]/75 via-40% to-transparent to-75%"
      />
      <div
        class="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#0b0a0f] to-transparent"
      />

      <div class="mx-auto w-full max-w-7xl px-6 lg:px-8 py-24">
        <div class="max-w-2xl">
          <img
            :src="logoBig"
            alt="Crowd Control"
            class="w-full max-w-md drop-shadow-header"
          >

          <h1
            class="mt-8 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
          >
            The collectible card game
            <span
              class="bg-gradient-to-r from-cc-yellow to-cc-red bg-clip-text text-transparent"
            >made by players.</span>
          </h1>
          <p class="mt-6 text-lg text-white/70 max-w-xl leading-relaxed">
            Design cards, vote on balance and shape every part of the game.
            Crowd Control runs on its own blockchain, so the community owns what
            it builds.
          </p>

          <div class="mt-10 flex flex-wrap items-center gap-4">
            <router-link
              to="/cardCreator"
              :class="btnPrimary"
            >
              Create cards
              <span aria-hidden="true">→</span>
            </router-link>
            <router-link
              to="/download"
              :class="btnSecondary"
            >
              Play the game
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Partner strip -->
    <section class="border-y border-white/5 bg-white/[0.02]">
      <div class="mx-auto max-w-7xl px-6 lg:px-8 py-10">
        <p
          class="text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/40"
        >
          Presented at & supported by
        </p>
        <div
          class="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-8"
        >
          <img
            v-for="logo in partnerLogos"
            :key="logo.name"
            :alt="logo.name"
            :src="logo.src"
            class="h-10 sm:h-12 w-auto object-contain opacity-50 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
          >
        </div>
      </div>
    </section>

    <!-- Pillars -->
    <section class="relative py-24 sm:py-32">
      <div
        class="pointer-events-none absolute left-1/2 top-0 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-cc-red/10 blur-3xl"
      />
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-cc-red">
            Get started now
          </p>
          <h2 class="mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Be part of every step of the game
          </h2>
          <p class="mt-5 text-lg text-white/60">
            Crowd Control is built on our own blockchain and lets
            <b class="text-white">you</b> decide what the game becomes.
          </p>
        </div>

        <div class="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <component
            :is="pillar.route ? 'router-link' : 'div'"
            v-for="pillar in pillars"
            :key="pillar.heading"
            :to="pillar.route ? { name: pillar.route } : undefined"
            class="group relative flex flex-col items-center text-center transition duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cc-yellow"
          >
            <div class="relative mx-auto w-full max-w-72">
              <div
                class="absolute inset-0 m-auto h-40 w-28 rounded-full bg-cc-yellow/0 blur-2xl transition duration-500 group-hover:bg-cc-yellow/30"
              />
              <img
                alt=""
                aria-hidden="true"
                :src="pillar.image"
                width="616"
                height="920"
                loading="lazy"
                decoding="async"
                class="relative block w-full h-auto object-contain drop-shadow-2xl transition duration-500 group-hover:scale-[1.02]"
              >
            </div>
            <h3 class="sr-only">
              {{ pillar.heading }}
            </h3>
            <p class="sr-only">
              {{ pillar.text }}
            </p>
            <span
              v-if="pillar.route"
              class="mt-4 text-sm font-semibold text-cc-yellow opacity-80 transition group-hover:opacity-100"
            >
              {{ pillar.cta }} →
            </span>
          </component>
        </div>
      </div>
    </section>

    <!-- Sets & boosters -->
    <section class="py-12 sm:py-20">
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          class="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cc-yellow/15 via-white/[0.03] to-cc-red/15 px-8 py-14 sm:px-14 lg:py-20"
        >
          <div
            class="absolute inset-0 -z-10 bg-[url('@/assets/figma/pixelart.png')] bg-cover bg-center opacity-[0.07] mix-blend-luminosity"
          />
          <div class="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p
                class="text-sm font-semibold uppercase tracking-[0.2em] text-cc-yellow"
              >
                Sets & Boosters
              </p>
              <h2 class="mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
                New sets, built by the community
              </h2>
              <p class="mt-5 text-lg text-white/60 max-w-lg">
                Every card is designed and voted in by players. Browse the
                latest promoted sets and find your next favourite.
              </p>
              <div class="mt-8 flex flex-wrap gap-4">
                <router-link
                  to="/gallery"
                  :class="btnPrimary"
                >
                  Visit gallery
                </router-link>
                <router-link
                  to="/learn"
                  :class="btnSecondary"
                >
                  Learn to play
                </router-link>
              </div>
            </div>
            <div class="relative">
              <div
                class="absolute inset-8 -z-10 rounded-full bg-cc-yellow/20 blur-3xl"
              />
              <img
                alt="Pond of Awakening, Night Fairy, Bio-Mechanical Colossus, Perpetuum Mobile and Fire Nova"
                width="1800"
                height="1220"
                loading="lazy"
                decoding="async"
                :src="multiCards"
                class="mx-auto w-full max-w-xl object-contain drop-shadow-2xl transition duration-700 hover:scale-[1.03] hover:-rotate-1"
              >
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Community / game board -->
    <section class="relative py-24 sm:py-32">
      <div
        class="pointer-events-none absolute bottom-0 left-1/2 -z-10 h-[30rem] w-[70rem] -translate-x-1/2 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div class="mx-auto max-w-7xl px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="text-sm font-semibold uppercase tracking-[0.2em] text-teal-400">
            Community
          </p>
          <h2 class="mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            Be part of the game
          </h2>
          <p class="mt-5 text-lg text-white/60">
            Crowd Control is a growing community based on open source and
            collaboration. Learn the game and tell us what you think.
          </p>
          <div class="mt-8 flex justify-center">
            <a
              href="https://discord.gg/ZKKbhUs"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-2 rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-black shadow-lg shadow-teal-500/25 transition hover:bg-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
            >
              Join our Discord
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div class="relative mx-auto mt-16 max-w-5xl">
          <div
            class="rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-teal-500/10 ring-1 ring-white/5"
          >
            <img
              alt="Crowd Control game board"
              :src="gameBoard"
              class="w-full rounded-xl"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- Closing CTA -->
    <section class="border-t border-white/5">
      <div
        class="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-20 text-center lg:flex-row lg:justify-between lg:text-left lg:px-8"
      >
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold tracking-tight">
            Ready to build your first card?
          </h2>
          <p class="mt-2 text-white/60">
            It takes a few minutes, and the community decides what makes it in.
          </p>
        </div>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/cardCreator"
            :class="btnPrimary"
          >
            Open card creator
          </router-link>
          <router-link
            to="/download"
            :class="btnSecondary"
          >
            Download client
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import gameBoard from "@/assets/figma/GameBoard.png";
import createCard from "@/assets/figma/FeatureCreate.webp";
import playCard from "@/assets/figma/FeaturePlay.webp";
import voteCard from "@/assets/figma/FeatureVote.webp";
import ownCard from "@/assets/figma/FeatureOwn.webp";
import multiCards from "@/assets/figma/MulticardsCurrent.webp";
import logoBig from "@/assets/figma/LogoBig.png";
import icfLogo from "@/assets/figma/PresentationLogos/ICF.png";
import gonftLogo from "@/assets/figma/PresentationLogos/GoNFTs.png";
import coinliveLogo from "@/assets/figma/PresentationLogos/coinlive.png";
import hackatomLogo from "@/assets/figma/PresentationLogos/hackatom.png";
import landingBackground from "@/assets/figma/LandingPageBackground/LandingBackground-thicc.jpeg";

const btnBase =
  "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const btnPrimary = `${btnBase} bg-cc-yellow text-black shadow-lg shadow-cc-yellow/20 hover:bg-[#ffd583] focus-visible:outline-cc-yellow`;
const btnSecondary = `${btnBase} border border-white/20 bg-white/5 text-white backdrop-blur hover:bg-white/10 hover:border-white/40 focus-visible:outline-white`;

const partnerLogos = [
  { name: "Interchain Foundation", src: icfLogo },
  { name: "GoNFTs", src: gonftLogo },
  { name: "HackAtom", src: hackatomLogo },
  { name: "Coinlive", src: coinliveLogo },
];

type Pillar = {
  image: string;
  heading: string;
  text: string;
  route?: string;
  cta?: string;
};

const pillars: Pillar[] = [
  {
    image: createCard,
    heading: "Create",
    text: "Design your own cards. Bring your ideas to life.",
    route: "CardCreator",
    cta: "Start creating",
  },
  {
    image: playCard,
    heading: "Play",
    text: "Build your deck. Unleash your combos.",
    route: "Download",
    cta: "Get the client",
  },
  { image: voteCard, heading: "Vote", text: "Shape the balance. Decide what comes next." },
  { image: ownCard, heading: "Own", text: "Build your collection. Keep it. Trade it." },
];
</script>
