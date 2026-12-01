<template>
  <div
    class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-white md:flex md:gap-8 lg:gap-12"
  >
    <div class="text-center md:w-[21rem] md:shrink-0 space-y-4">
      <h1 class="md:hidden text-4xl font-bold tracking-tight pb-4">
        {{ heading }}
      </h1>
      <div class="rounded-2xl border border-white/10 bg-gradient-to-b from-cc-yellow/10 via-white/[0.03] to-white/[0.02] px-5 py-10">
        <div class="mx-auto h-64 w-64 max-w-full relative group rounded-full ring-1 ring-white/15 ring-offset-4 ring-offset-cc-ink">
          <ProfilePicComponent
            :src="state.img"
            size="64"
            alt="Profile pic"
          />
          <button
            v-if="state.userIsUser"
            class="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full bg-black/60 p-3 ring-1 ring-white/20 backdrop-blur invisible group-hover:visible transition hover:bg-black/80"
            @click="showChooseModal"
          >
            <img
              :src="editImg"
              alt="edit"
              class="w-full"
            >
          </button>
        </div>
      </div>
      <UserViewHeadingContainer>
        <template #heading>
          Council status
        </template>
        <template #body>
          <p class="text-lg font-semibold text-white">{{ user.CouncilStatus }}</p>
          <BaseCCButton
            v-if="state.userIsUser"
            class="mt-4"
            :type="Color.YELLOW"
            @click="
              CouncilStatus[state.user.CouncilStatus] ==
                CouncilStatus.unavailable
                ? register()
                : deRegister()
            "
          >
            {{
              CouncilStatus[state.user.CouncilStatus] ==
                CouncilStatus.unavailable
                ? "Register for"
                : "Deregister from"
            }}
            council
          </BaseCCButton>
        </template>
      </UserViewHeadingContainer>
      <div class="space-y-4">
        <UserViewHeadingContainer v-for="coin in normalizeCoins(coins)">
          <template #heading>
            <a class="uppercase">{{ coin.denom }}</a> Balance
          </template>
          <template #body>
            <span class="text-2xl font-bold tracking-tight text-white tabular-nums">{{ coin.amount }}</span>
          </template>
        </UserViewHeadingContainer>
      </div>
    </div>
    <div class="mt-4 md:mt-0 flex-1 min-w-0 text-center md:text-left">
      <h1 class="max-md:hidden text-4xl lg:text-5xl font-bold tracking-tight pb-8">
        {{ heading }}
      </h1>
      <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <UserViewHeadingContainer class="[overflow-wrap:anywhere]">
          <template #heading>
            Wallet
          </template>
          <template #body>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Address</b> <br><span class="font-mono text-sm text-white/80">{{ state.addr }}</span><br>
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Alias</b> <br><span class="text-white">{{ state.user.alias }}</span><br>
            <br>
            <RouterCCButton
              v-if="state.user.earlyAccess?.active"
              :type="Color.YELLOW"
              :to="{
                name: 'Download',
              }"
            >
              Early Access
            </RouterCCButton>
            <b
              v-else
              class="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/60"
            >
              No Early Access
            </b>
            <template v-if="state.user.earlyAccess?.active">
              <p
                v-if="state.user.earlyAccess?.invitedByUser"
                class="mt-3 text-sm text-white/60"
              >
                Inviter:
                <CompactAddressComponent
                  :addr="state.user.earlyAccess?.invitedByUser"
                />
              </p>
              <p
                v-else-if="state.user.earlyAccess?.invitedUser"
                class="mt-3 text-sm text-white/60"
              >
                Invited:
                <CompactAddressComponent
                  :addr="state.user.earlyAccess?.invitedUser"
                />
              </p>
            </template>
          </template>
        </UserViewHeadingContainer>
        <UserViewHeadingContainer>
          <template #heading>
            My Cards
          </template>
          <template #body>
            <b class="block pb-4 text-lg font-semibold text-white">{{ state.user.ownedCardSchemes.length }} Card Frame{{
              state.user.ownedCardSchemes.length == 1 ? "" : "s"
            }}</b>
            <div class="pb-6">
              <p class="pb-3">
                <b class="text-lg font-semibold text-white">{{ state.user.ownedPrototypes.length }} {{ "Master Card"
                }}{{ state.user.ownedPrototypes.length == 1 ? "" : "s" }}</b>
              </p>
              <RouterCCButton
                :type="Color.YELLOW"
                :to="{
                  name: 'Gallery',
                  query: { owner: state.addr, sortBy: 'Name' },
                }"
              >
                View in gallery
              </RouterCCButton>
            </div>
            <div class="border-t border-white/10 pt-4">
              <p class="pb-3">
                <b class="text-lg font-semibold text-white">{{ state.user.cards.length }} {{ "Card"
                }}{{ state.user.cards.length == 1 ? "" : "s" }}</b>
              </p>
              <RouterCCButton
                :type="Color.YELLOW"
                :to="{
                  name: 'Gallery',
                  query: { cards: state.user.cards },
                }"
              >
                View in gallery
              </RouterCCButton>
            </div>
          </template>
        </UserViewHeadingContainer>

        <UserViewHeadingContainer>
          <template #heading>
            Encounters
          </template>
          <template #body>
            <div class="space-y-2">
              <div class="py-1"
                v-for="(encounter, key) in state.ownEncounters"
                :key="key">
                  <RouterCCButton

                  :type="Color.YELLOW"
                  :to="{
                    name: 'EncounterCreator',
                    query: { id: encounter.id },
                  }"
                >
                  Edit {{ encounter.name }}
                </RouterCCButton>
              </div>
              <div class="py-1">
                <RouterCCButton
                  :type="Color.RED"
                  :to="{
                    name: 'EncounterCreator',
                    query: { id: -1 },
                  }"
                >
                  Create new Encounter
                </RouterCCButton>
              </div>
            </div>
          </template>
        </UserViewHeadingContainer>

        <UserViewHeadingContainer>
          <template #heading>
            Recent Activity
          </template>
          <template #body>
            <RouterCCButton
              :type="Color.YELLOW"
              :to="{ name: 'Vote' }"
            >
              Go to Voting
            </RouterCCButton>
          </template>
        </UserViewHeadingContainer>
      </div>
      <UserViewHeadingContainer class="mt-6">
        <template #heading>
          Play History
        </template>
        <template #body>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            <UserViewHeadingContainer
              v-for="(match, key) in state.matches"
              :key="key"
            >
              <template #heading>
                Match {{ key }}
              </template>
              <template #body>
                {{
                  (match.playerA.addr == state.addr &&
                    match.outcome == "AWon") ||
                    (match.playerB.addr == state.addr && match.outcome == "BWon")
                    ? "WIN"
                    : "LOSE"
                }}
              </template>
            </UserViewHeadingContainer>
          </div>
        </template>
      </UserViewHeadingContainer>
    </div>
  </div>
  <ChoosePBModal
    v-if="state.isChooseModalVisible"
    :card-ids="state.user.ownedPrototypes"
    :current="state.user.profileCard"
    @close="closeChooseModal"
  />
</template>

<script setup lang="ts">
import * as R from "ramda";
import { useAddress } from "@/def-composables/useAddress";
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { useQuery } from "@/def-composables/useQuery";
import { validAddress } from "@/utils/validation";
import { useTx } from "@/def-composables/useTx";
import { useProfilePic } from "@/def-composables/useProfilePic";
import type { Coin } from "@/model/Coin";
import { normalizeCoins } from "@/utils/utils";
import { computed, type ComputedRef, onMounted, reactive, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUser } from "@/def-composables/useUser";
import { User } from "decentralcardgame-cardchain-client-ts/DecentralCardGame.cardchain.cardchain/types/cardchain/cardchain/user";
import { Match } from "decentralcardgame-cardchain-client-ts/DecentralCardGame.cardchain.cardchain/types/cardchain/cardchain/match";
import UserViewHeadingContainer from "@/views/UserView/UserViewHeadingContainer.vue";
import RouterCCButton from "@/components/elements/CCButton/RouterCCButton.vue";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import ProfilePicComponent from "@/components/elements/ProfilePicComponent.vue";
import editImg from "@/assets/figma/edit.png";
import ChoosePBModal from "@/components/modals/ChoosePBModal.vue";
import { Color } from "@/components/utils/color";
import { CouncilStatus } from "decentralcardgame-cardchain-client-ts/DecentralCardGame.cardchain.cardchain/types/cardchain/cardchain/user";
import CompactAddressComponent from "@/components/elements/CompactAddressComponent.vue";

const { queryQUser, queryAllBalances, queryQMatches } = useQuery();
const { queryQEncounters, queryQEncountersWithImage } = useQuery();
const { registerForCouncil, rewokeCouncilRegistration } = useTx();
const { address } = useAddress();
const { loggedIn } = useLoggedIn();
const { getImg } = useProfilePic();
const { user, coins, queryCoins, queryUser } = useUser();
const { loggedInProfilePic } = useProfilePic();
const route = useRoute();
const router = useRouter();

const initialState: {
  isChooseModalVisible: boolean;
  addr: string;
  user: User;
  coins: Array<Coin>;
  userIsUser: ComputedRef<boolean>;
  img: string;
  matches: { [key: string]: Match };
  ownEncounters: Array<{ id: number, name: string }>;
} = {
  isChooseModalVisible: false,
  addr: "",
  user: User.fromPartial({}),
  coins: new Array<Coin>(),
  userIsUser: computed(() => loggedIn.value && state.addr == address.value),
  img: "jaja",
  matches: {},
  ownEncounters: [],
};

const state = reactive(initialState);

const heading = computed(() => {
  return state.userIsUser ? "My Account" : state.user.alias;
});

watch(user, (val) => {
  if (state.userIsUser) state.user = val;
});
watch(coins, (val) => {
  if (state.userIsUser) state.coins = normalizeCoins(val);
});
watch(loggedInProfilePic, (val) => {
  if (state.userIsUser) state.img = val;
});

const init = () => {
  state.addr = route.params.id.toString();

  if (state.userIsUser) {
    state.user = user.value;
    state.coins = normalizeCoins(coins.value);
    state.img = loggedInProfilePic.value;
  }

  if (!validAddress(state.addr)) {
    router.push({ name: "NotFound" });
  }

  getUser();
  getCoins();
  getMatches();
  getEncounters();
  console.log("USER", state);
};

watch(() => route.params.id, init);

onMounted(init);

const getUser = () => {
  if (state.userIsUser) {
    queryUser();
  } else {
    queryQUser(state.addr).then((user) => {
      state.user = user;
      getImg(state.user, state.addr).then((img) => {
        state.img = img;
      });
    });
  }
};

const getCoins = () => {
  if (state.userIsUser) {
    queryCoins();
  } else {
    queryAllBalances(state.addr).then((coins) => {
      state.coins = normalizeCoins(coins.balances);
    });
  }
};

const getMatches = () => {
  queryQMatches({ containsUsers: state.addr, "ignore.outcome": true }).then(
    (res) => {
      state.matches = {};
      res.matches.forEach((value: Match, idx: number) => {
        state.matches[res.matchesList[idx]] = value;
      });
    },
  );
};

const getEncounters = () => {
  queryQEncounters()
  .then((res) => {
    state.ownEncounters = R.map(y => ({id: y.Id, name: y.name}), R.filter(x => x.owner == state.addr, res.encounters))
  })
  console.log("ownEncounters", state.ownEncounters)
}

const register = () => registerForCouncil(getUser, console.log);
const deRegister = () => rewokeCouncilRegistration(getUser, console.log);

const showChooseModal = () => {
  state.isChooseModalVisible = true;
};
const closeChooseModal = () => {
  state.isChooseModalVisible = false;
  getUser();
};
</script>
