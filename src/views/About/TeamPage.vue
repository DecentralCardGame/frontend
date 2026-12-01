<template>
  <div class="bg-[#0b0a0f] text-white">
    <div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="item in items"
          class="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-cc-yellow/40 hover:bg-white/[0.06]"
        >
          <img
            :alt="item.name"
            :src="item.pic"
            class="mb-5 h-32 w-32 rounded-full object-cover ring-1 ring-white/10 transition duration-300 group-hover:ring-cc-yellow/50"
          >
          <p class="text-lg font-semibold tracking-tight">
            {{ item.name }}
          </p>
          <p class="mt-1 text-sm text-white/60">{{ item.desc }}</p>
        </div>
        <div class="flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <img
            alt="logo"
            class="w-full max-w-[15rem] object-contain"
            :src="logo"
          >
        </div>
        <div class="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 sm:col-span-2 lg:col-span-1">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-cc-yellow">
            Honourable Mentions
          </p>
          <br>
          <p class="text-white/70 leading-relaxed">
            Stefi Rescheleit<br>
            Benny Renz<br>
            Harold Zellner<br>
            Thilo Billerbeck <br>
            Andy Frankenberger <br>
            Tom König <br>
            Jette Czoschke <br>
            Danny Czoschke
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import patrick from "@/assets/team/patrick.webp";
import anna from "@/assets/team/anna.webp";
import marius from "@/assets/team/marius.webp";
import peer from "@/assets/team/peer.webp";
import niko from "@/assets/team/niko.webp";
import jannik from "@/assets/team/jannik.webp";
import kosta from "@/assets/team/kosta.webp";
import benny from "@/assets/team/benny.webp";
import stefi from "@/assets/team/stefi.webp";
import noah from "@/assets/team/noah.webp";
import clarissa from "@/assets/team/clarissa.webp";
import logo from "@/assets/figma/CCLogo.png";

const items: { pic: any; name: string; desc: string }[] = [
  { pic: patrick, name: "Patrick", desc: "Technical lead" },
  { pic: anna, name: "Anna", desc: "Creative lead" },
  { pic: marius, name: "Marius", desc: "Game Dev lead" },
  { pic: peer, name: "Peer", desc: "Blockchain Dev" },
  { pic: niko, name: "Niko", desc: "Unity Dev" },
  { pic: jannik, name: "Jannik", desc: "Game Design" },
  { pic: clarissa, name: "Clarissa", desc: "Music Composition" },
  { pic: kosta, name: "Kosta", desc: "2D Artist" },
  { pic: noah, name: "Noah", desc: "Game Design" },

];
</script>
