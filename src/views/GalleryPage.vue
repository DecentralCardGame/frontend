<template>
  <div class="mx-auto flex w-full max-w-[120rem] gap-6 px-4 py-6 text-white sm:px-6 lg:gap-8 lg:px-8 lg:py-10 max-lg:flex-col">
    <div
      class="relative z-10 self-start w-full lg:w-80 lg:shrink-0 rounded-2xl border border-white/10 bg-white/[0.03]
            p-5 sm:p-6"
    >
      <div class="">
        <div class="flex flex-row justify-center items-center lg:hidden">
          <BaseCCButton
            :type="Color.RED"
            @click="filtersVisible = !filtersVisible"
          >
            Gallery Filters
          </BaseCCButton>
        </div>
        <div
          v-if="filtersVisible"
          class="space-y-6 max-lg:mt-6"
        >

          <GalleryFilterImageChooser :options="classOptions" />
          <Checkbox v-model="galleryFilters.multiClass">
            exclusive class matching
          </Checkbox>
          <div class="border-t border-white/10" />
          <GalleryFilterImageChooser :options="typeOptions" />
          <div class="border-t border-white/10" />
          <div class="">
            <p class="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Search for</p>
            <div class="[&>br]:hidden space-y-1">
              <CCInput
                v-model="galleryFilters.nameContains"
                placeholder="name"
              />
              <br>
              <CCInput
                v-model="galleryFilters.notesContains"
                placeholder="notes"
              />
              <br>
              <CCInput
                v-model="galleryFilters.keywordsContains"
                placeholder="keywords"
              />
            </div>
          </div>
          <CCInput
            v-model="galleryFilters.owner"
            placeholder="owner"
            :max-length="41"
          />
          <Checkbox
            v-if="loggedIn"
            :model-value="galleryFilters.owner === address"
            @update:model-value="
              (v: boolean) => (galleryFilters.owner = v ? address : '')
            "
          >
            My Cards
          </Checkbox>
          <div class="border-t border-white/10" />
          <div class="flex flex-col items-start gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/40 [&>br]:hidden [&>*:first-child]:mb-3 [&>*]:normal-case [&>*]:tracking-normal">
            Rarity:
            <Dropdown
              v-model="galleryFilters.rarity"
              :display-fn="
                (v?) => (typeof v === 'undefined' ? '?' : CardRarity[v])
              "
              :options="[
                undefined,
                CardRarity.common,
                CardRarity.uncommon,
                CardRarity.rare,
                CardRarity.exceptional,
                CardRarity.unique,
              ]"
            />
            <br>
            Status:
            <Dropdown
              v-model="galleryFilters.status"
              :display-fn="(v) => (v == 'playable' ? 'playable' : Status[v])"
              :options="
                new Array<GalleryStatus>(
                  'playable',
                  Status.prototype,
                  Status.trial,
                  Status.permanent,
                  Status.bannedSoon,
                  Status.bannedVerySoon,
                  Status.banned,
                )
              "
            />
          </div>
        </div>
      </div>
    </div>

    <div class="min-w-0 grow max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-white sm:p-6 lg:p-8">
      <div class="">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-4">
          <div class="flex items-center max-md:hidden">
            <p class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60">
              {{ cardList.length }} Results
            </p>
          </div>
          <div class="order-first">
            <p class="text-3xl font-bold tracking-tight sm:text-4xl">
              Gallery
            </p>
          </div>
          <div class="ml-auto flex items-center gap-3">
            <p class="my-auto text-xs font-semibold uppercase tracking-[0.2em] text-white/40 max-md:hidden">
              Sort by
            </p>
            <Dropdown
              v-model="galleryFilters.sortBy"
              class="my-auto"
              :type="Color.RED"
              :options="['Name', 'CastingCost', 'Id']"
              :display-fn="(v) => (v == 'CastingCost' ? 'Casting cost' : v)"
            />
            <SortDirectionButton
              v-model="revertSort"
              class="my-auto"
            />
          </div>
        </div>
        <div class="mt-6 w-full border-t border-white/10" />
      </div>
        <GalleryComponent
          :cards-2per-page="galleryFilters.cardsPerPage"
          :all-card-ids="revertSort ? cardList.toReversed() : cardList"
          @card-clicked="openCardviewModel"
        />
    </div>
  </div>
  <CardviewModal
    v-if="isCardViewModalVisible"
    :id="cardViewModalCardId"
    @close="isCardViewModalVisible = false"
  />
</template>

<script setup lang="ts">
import * as R from "ramda";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import GalleryComponent from "@/components/elements/GalleryComponent.vue";
import techActive from "@/assets/figma/ClassesButtons/tech.png";
import techInactive from "@/assets/figma/ClassesButtons/tech_unselected.png";
import cultureActive from "@/assets/figma/ClassesButtons/culture.png";
import cultureInactive from "@/assets/figma/ClassesButtons/culture_unselected.png";
import natureActive from "@/assets/figma/ClassesButtons/nature.png";
import natureInactive from "@/assets/figma/ClassesButtons/nature_unselected.png";
import mystActive from "@/assets/figma/ClassesButtons/myst.png";
import mystInactive from "@/assets/figma/ClassesButtons/myst_unselected.png";
import hqActive from "@/assets/figma/TypesButtons/hq.png";
import hqInactive from "@/assets/figma/TypesButtons/hq_unselected.png";
import entityActive from "@/assets/figma/TypesButtons/entity.png";
import entityInactive from "@/assets/figma/TypesButtons/entity_unselected.png";
import actionActive from "@/assets/figma/TypesButtons/action.png";
import actionInactive from "@/assets/figma/TypesButtons/action_unselected.png";
import placeActive from "@/assets/figma/TypesButtons/place.png";
import placeInactive from "@/assets/figma/TypesButtons/place_unselected.png";
import type { GalleryFilterImageChooserOptions } from "@/components/elements/Gallery/types";
import type { GalleryFilters, GalleryStatus } from "@/model/GalleryFilters";
import GalleryFilterImageChooser from "@/components/elements/Gallery/GalleryFilterImageChooser.vue";
import Dropdown from "@/components/elements/Dropdown/Dropdown.vue";
import { Color } from "@/components/utils/color";
import Checkbox from "@/components/elements/Checkbox.vue";
import { useGallery } from "@/def-composables/useGallery";
import { normalizeQuery } from "@/utils/utils";
import CCInput from "@/components/elements/CCInput/CCInput.vue";
import {
  CardRarity,
  Status,
} from "decentralcardgame-cardchain-client-ts/DecentralCardGame.cardchain.cardchain/types/cardchain/cardchain/card";
import CardviewModal from "@/components/modals/CardviewModal.vue";
import { Card } from "@/model/Card";
import SortDirectionButton from "@/components/elements/SortDirectionButton.vue";
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { useAddress } from "@/def-composables/useAddress";

const route = useRoute();
const router = useRouter();
const { loggedIn } = useLoggedIn();
const { address } = useAddress();
const isCardViewModalVisible = ref(false);
const cardViewModalCardId = ref(-1);
const {
  cardList,
  loadQueryCardList,
  galleryFilters,
  pageQueryFromGalleryFilters,
  galleryFiltersFromPageQuery,
} = useGallery();

let filtersVisible = ref(true);

const revertSort = ref(false);

const classOptions: GalleryFilterImageChooserOptions<GalleryFilters> = [
  {
    active: techActive,
    inactive: techInactive,
    label: "tec",
    name: "technology",
  },
  {
    active: cultureActive,
    inactive: cultureInactive,
    label: "cul",
    name: "culture",
  },
  {
    active: natureActive,
    inactive: natureInactive,
    label: "nat",
    name: "nature",
  },
  {
    active: mystActive,
    inactive: mystInactive,
    label: "mys",
    name: "mysticism",
  },
];

const typeOptions: GalleryFilterImageChooserOptions<GalleryFilters> = [
  {
    active: hqActive,
    inactive: hqInactive,
    label: "hq",
    name: "hq",
  },
  {
    active: entityActive,
    inactive: entityInactive,
    label: "ent",
    name: "entity",
  },
  {
    active: actionActive,
    inactive: actionInactive,
    label: "act",
    name: "action",
  },
  {
    active: placeActive,
    inactive: placeInactive,
    label: "pla",
    name: "place",
  },
];

onMounted(() => {
  const query = route.query
  if (!R.isEmpty(query)) {
    if ((query as {cards?: number[]}).cards) {
      cardList.value = (query as {cards?: number[]}).cards!
    } else {
      galleryFiltersFromPageQuery(normalizeQuery(route.query));
      router.push({ path: "gallery", query: query });
      loadQueryCardList(pageQueryFromGalleryFilters());
    }
  } else if (cardList.value.length == 0) {
    router.push({ path: "gallery", query: query });
    loadQueryCardList(pageQueryFromGalleryFilters());
  } else {
    router.push({ path: "gallery", query: pageQueryFromGalleryFilters() });
  }
});

const openCardviewModel = (card: Card) => {
  cardViewModalCardId.value = Number(card.id);
  //router.replace({ name: "CardView", params: { id: cardId } });
  isCardViewModalVisible.value = true;
};
</script>
