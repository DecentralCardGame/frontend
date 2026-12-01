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
    </div>
    <div class="mt-4 md:mt-0 flex-1 min-w-0 text-center md:text-left">
      <h1 class="max-md:hidden text-4xl lg:text-5xl font-bold tracking-tight pb-8">
        {{ heading }}
      </h1>
      <div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <UserViewHeadingContainer class="lg:col-span-2 [overflow-wrap:anywhere]">
          <template #heading>
            Wallet
          </template>
          <template #body>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Address</b> <br>{{ state.addr }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Alias</b> <br>{{ state.user.alias }}
            <br><br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Zealy ID</b> <br>{{ state.rewards[0].ZealyID }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">Airdrop</b> <br>{{ state.rewards[0].Airdrop }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">InGameCredits</b> <br>{{ state.rewards[0].InGameCredits }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">EarlyAccessToGame</b> <br>{{ state.rewards[0].EarlyAccessToGame }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">BoosterPacks</b> <br>{{ state.rewards[0].BoosterPacks }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">DiscordUsername</b> <br>{{ state.rewards[0].DiscordUsername }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">AmbassadorProgramAdvisory</b> <br>{{ state.rewards[0].AmbassadorProgramAdvisory }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">WLForTheTokenSale</b> <br>{{ state.rewards[0].WLForTheTokenSale }}
            <br>
            <b class="text-xs font-medium uppercase tracking-wider text-white/45">WLForTheTokenSaleBetterPrice</b> <br>{{ state.rewards[0].WLForTheTokenSaleBetterPrice }}
            <br>
          </template>
        </UserViewHeadingContainer>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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
import axios from "axios";

const { queryQUser, queryAllBalances, queryQMatches } = useQuery();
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
} = {
  isChooseModalVisible: false,
  addr: "",
  user: User.fromPartial({}),
  coins: new Array<Coin>(),
  userIsUser: computed(() => loggedIn.value && state.addr == address.value),
  img: "jaja",
  matches: {},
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

  // get the reward list from the server
  axios.get('https://cardchain.crowdcontrol.network/files/rewards.csv')
    .then((response) => {
      var lines=response.data.split("\n");
      var result = [];
      var headers=lines[0].split(",");
      for(var i=1; i<lines.length; i++) {
        var obj = {};
        var currentline=lines[i].split(",");
        for(var j=0; j<headers.length; j++){
            obj[headers[j]] = currentline[j];
        }
        if (obj.CCAddress == state.addr)
          result.push(obj);
          state.rewards = result;
      }
      console.log("matching entries:", result);
    })


  if (state.userIsUser) {
    state.user = user.value;
    state.coins = normalizeCoins(coins.value);
    state.img = loggedInProfilePic.value;
  }

  if (!validAddress(state.addr)) {
    router.push({ name: "NotFound" });
  }

  router.push({ name: "Rewards", params: { id: state.addr } });
  getUser();
  console.log(state.user)
};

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

</script>
