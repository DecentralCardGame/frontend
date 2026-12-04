<template>
  <div class="bg-[#0b0a0f] text-white">
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div class="mx-auto flex max-w-5xl flex-col justify-center text-center">
        <img
          :src="logo"
          alt="logo"
          class="mx-auto w-56 sm:w-72"
        >
        <br>
        <p class="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/70 [&>b]:mt-12 [&>b]:block [&>b]:text-xs [&>b]:font-semibold [&>b]:uppercase [&>b]:tracking-[0.2em] [&>b]:text-cc-yellow [&>br:nth-of-type(2)]:hidden">
          As a DAO, we are encouraging decentralized contributions to <br>
          the project. Join the Project by contacting us on Discord.<br>
          <b> Our Community Contributors </b>
        </p>
        <br>
        <div class="mt-2 flex flex-wrap justify-center gap-2 sm:gap-3">
          <p
            v-for="name in names"
            :key="name"
            class="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-white/80 transition hover:border-cc-yellow/40 hover:text-white"
          >
            {{ name }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import logo from "@/assets/figma/CCLogo.png";

const names = [
  "RUSLAN",
  "“Vnode_casH”",
  "Carden",
  "cryptobtcbuyer",
  "MMS",
  "BonyNode",
  "safe",
  "sminempepe",
  "Gliderso",
  "Tarzik",
  "ArtiDS_Node",
  "Cardep",
  "stakr.space",
  "Shoni",
  "Yurbason",
  "icodragon [NODERS]",
  "JahaND",
  "gönlü zengin",
  "xAlex",
  "Sr20de",
  "Oxyde",
  "Asadovka | Nodejumper",
  "[NODERS]TEAM",
  "molla202",
  "dimasik",
  "kjnodes",
  "Cumulo",
  "Nodes|Bull Rancho",
  "NodeStake",
  "Mondrago (@Mr__)",
  "Apollo",
  "dreamstaker",
  "Lis1",
  "ser",
  "serotonin",
  "79anvi ",
  "ArcLing",
  "cryptech",
  "Anatolian Team",
  "ozzycard",
  "AlxVoy  ANODE.TEAM",
  "ITpro",
  "SINNER",
  "Biker4b",
  "sashamaxymchuk",
  "itrocket",
  "bulevar",
  "Nodeist",
  "laserlincoln",
  "cardex",
  "cardchain.acloud.pp.ua",
  "⭐️ PPNV Service ⭐️",
  "D-stake",
  "AnnaSot",
  "Decloud Nodes Lab",
  "Validator.run",
  "@JulyC92894454",
  "superjax",
  "Carder",
  "web34ever",
  "lesnik | UTSA",
  "STAVR",
  "КРИПТОГЕНОФФ",
  "lesya",
  "ramuchi.tech",
  "OranG3cluB",
  "raymondctc (@holdnostake)",
  "AM Solutions ",
  "078F5410FD08B19E",
  "KolTigin",
  "Cardel",
  "@vadyhodler777",
  "silent",
  "ark33",
  "NOXU",
  "Moonbridge",
  "liveevilll",
  "AlexeyM",
  "SRG0Z10",
  "Kolot",
  "Midora",
];
</script>
