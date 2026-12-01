<template>
  <transition name="modal-fade">
    <div class="fixed inset-0 z-[1000] flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <div
        aria-describedby="modalDescription"
        aria-labelledby="modalTitle"
        class="relative m-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-cc-surface text-white shadow-2xl shadow-black/50"
        role="dialog"
      >
        <header
          id="modalTitle"
          class="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 text-lg font-semibold tracking-tight text-white"
        >
          <slot name="header">
            Card Frame Auction
            <button
              aria-label="Close modal"
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
              type="button"
              @click="close"
            >
              x
            </button>
          </slot>
        </header>
        <section
          id="modalDescription"
          class="p-6 text-sm text-white/70"
        >
          <slot name="body">
            <table class="w-full border-separate border-spacing-y-2 text-left">
              <tr>
                <td>You have:</td>
                <td>
                  <b>{{ state.ownedCardFrames }} Card Frames</b>
                </td>
              </tr>
              <tr>
                <br>
              </tr>
              <tr>
                <td>Current price:</td>
                <td>
                  <b>{{ state.currentPrice }}</b>
                </td>
                <td>credits</td>
              </tr>
              <tr>
                <td>You have:</td>
                <td>
                  <b>{{ state.creditsAvailable }} </b>
                </td>
                <td>credits</td>
              </tr>
              <tr>
                <td>Your bid:</td>
                <td>
                  <input
                    v-model="state.currentBid"
                    :placeholder="[[state.currentBid]]"
                    size="3"
                    class="w-24 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white placeholder-white/30 focus:border-cc-yellow/60 focus:outline-none focus:ring-0"
                    type="text"
                    @keypress="isNumber($event)"
                  >
                </td>
                <td>credits</td>
              </tr>
            </table>
          </slot>
        </section>
        <footer class="flex items-center justify-end gap-3 border-t border-white/10 px-6 py-4">
          <slot name="footer" />
          <button
            aria-label="Close modal"
            class="rounded-full bg-cc-yellow px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110"
            type="button"
            @click="buyCardFrame"
          >
            Buy
          </button>
        </footer>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { useQuery } from "@/def-composables/useQuery";
import { useTx } from "@/def-composables/useTx";
import { Coin } from "@/model/Coin";
import { computed, type ComputedRef, onMounted, reactive } from "vue";
import { useUser } from "@/def-composables/useUser";

const { queryQCardchainInfo } = useQuery();
const { buyCardScheme } = useTx();
const { user, coins, queryUser, queryCoins } = useUser();

const emit = defineEmits(["close"]);

const initialState: {
  ownedCardFrames: ComputedRef<number>,
  currentPrice: number,
  currentBid: number,
  creditsAvailable: ComputedRef<number>
} = {
  ownedCardFrames: computed(() => user.value.ownedCardSchemes.length),
  currentPrice: -1,
  currentBid: -1,
  creditsAvailable: computed(() => {
    let usableCoins: Coin[] = coins.value.filter((coin: Coin) => coin.denom == "ucredits");
    if (usableCoins.length == 0) {
      throw new Error("No usable coins available");
    }
    return Coin.from(usableCoins[0]).normalize().amount;
  })
};

const state = reactive(initialState);

onMounted(() => {
  queryQCardchainInfo({})
    .then(res => {
      console.log(res);
      let credits = res.cardAuctionPrice.normalize().amount;
      state.currentBid = credits;
      state.currentPrice = credits;
    })
    .catch(res => {
      console.error(res);
      close();
    });
})

const close = () => emit("close");
const buyCardFrame = () => {
  emit("close");
  buyCardScheme(
    new Coin("credits", state.currentBid).denormalize().toCompatCoin(),
    () => {queryUser(); queryCoins()},
    console.log
  );
};
const isNumber = (evt: any) => {
  evt = evt || window.event;
  let charCode = (evt.which) ? evt.which : evt.keyCode;
  if ((charCode > 31 && (charCode < 48 || charCode > 57)) && charCode !== 46) {
    evt.preventDefault();
  } else {
    return true;
  }
}
</script>
