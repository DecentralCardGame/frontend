<template>
  <transition name="modal-fade">
    <div
      class="fixed inset-0 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      style="z-index: 1000;"
    >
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
            Transfer coins
          </slot>
          <button
            aria-label="Close modal"
            type="button"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-white"
            @click="close"
          >
            x
          </button>
        </header>
        <div class="flex flex-wrap items-center gap-3 p-6 text-sm text-white/70">
          Transfer
          <input
            v-model="amount"
            type="text"
            placeholder="amount"
            class="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/30 transition focus:border-cc-yellow/60 focus:outline-none focus:ring-0"
            @keypress="isNumber($event)"
          >
          <select
            v-model="denom"
            class="rounded-lg border border-white/10 bg-cc-surface py-2 pl-3 pr-8 text-sm text-white focus:border-cc-yellow/60 focus:ring-0"
          >
            <option
              v-for="coin, i in coins"
              :key="i"
            >
              {{ coin.denom }}
            </option>
          </select>
          to
          <input
            v-model="recipient"
            type="text"
            placeholder="'recipient'"
            class="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/30 transition focus:border-cc-yellow/60 focus:outline-none focus:ring-0"
          >
          <button
            class="rounded-full bg-cc-yellow px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110"
            @click="send"
          >
            Send
          </button>
          <a
            v-show="warningText"
            class="w-full text-sm text-red-300"
          >
            <br>{{ warningText }}
          </a>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang=ts>
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { useQuery } from "@/def-composables/useQuery";
import { useAddress } from "@/def-composables/useAddress";
import { validAddress } from "@/utils/validation";
import { useTx } from "@/def-composables/useTx";
import { errorMonitor } from "events";
import { Coin } from "@/model/Coin";

const { queryAllBalances } = useQuery()
const { send } = useTx()

export default {
  name: 'TransferModal',
  props: {
  },
  setup() {
    const { loggedIn } = useLoggedIn()
    const { address } = useAddress()

    return { loggedIn, address }
  },
  data() {
    return {
      amount: 0,
      denom: "",
      coins: new Array<Coin>(),
      recipient: "",
      warningText: "",
    }
  },
  watch: {
    loggedIn() {
      this.init()
    }
  },
  created() {
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      if (this.loggedIn) {
        this.getCoins()
      }
    },
    getCoins() {
      queryAllBalances(this.address)
      .then(res => {
        this.coins = res.balances
      })
    },
    close() {
      this.$emit('close')
    },
    isNumber: function (evt: any) {
      evt = evt || window.event
      let charCode = (evt.which) ? evt.which : evt.keyCode
      if ((charCode > 31 && (charCode < 48 || charCode > 57)) && charCode !== 46) {
        evt.preventDefault()
      } else {
        return true
      }
    },
    send() {
      if (! this.amount) {
        this.warningText = "Input an amount!"
        return
      }
      if (! this.denom) {
        this.warningText = "Choose a denom!"
        return
      }
      for (let i = 0; i < this.coins.length; i++) {
        if ((this.coins[i].denom == this.denom) && (Number(this.amount) > this.coins[i].amount)) {
          this.warningText = "You don't have that many coins!"
          return
        }
      }
      if (!validAddress(this.recipient)) {
        this.warningText = "Input a proper address!"
        return
      }
      this.warningText = ""
      send(
        [
          new Coin(
            this.denom,
            this.amount
          ).toCompatCoin()
        ],
        this.recipient,
        _ => {
          this.amount = 0
          this.denom = ""
        },
        err => {
          console.error(errorMonitor)
        }
      )
    }
  }
}

</script>
