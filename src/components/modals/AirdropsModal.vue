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
            Airdrops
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
        <div class="p-6 text-sm leading-relaxed text-white/70">
          <b class="text-white">Important:</b> <br>
          We are running a testnet. <br>
          This is not the mainnet. <br>
          Whatever you claim here can be gone <br>
          and will be gone, once the testnet resets. <br>
          But we will have an airdrop to all engaged <br>
          participants of our testnets. <br>
          <br>
          Claimable airdrops:
          <div class="mt-3 space-y-3">
            <div
              v-for="(drop, name) in airdrops"
              :key="name"
              class="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-white/80"
              :class="{ 'opacity-40 blur-[1px]': !isValid }"
            >
              {{ data[name].text }}
              <router-link
                class="font-medium text-cc-yellow hover:underline"
                :to="{name: data[name].linkData}"
              >
                {{ data[name].linkText }}
              </router-link>
              <div
                v-if="data[name].linkData"
                class="mt-2 text-xs font-semibold uppercase tracking-wider"
                :style="{color: (!drop) ? 'red' : 'green',}"
              >
                {{ !drop ? "not" : "" }} claimed
              </div>
              <div 
                v-else
                class="mt-2 text-xs font-semibold uppercase tracking-wider text-white/40"
              >
                not implemented
              </div>
            </div>
          </div>
          <div
            v-if="!isValid"
            class="mt-4 text-white/50"
          >
            There are no claimable airdrops anymore!
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang=ts>
import { useQuery } from "@/def-composables/useQuery";
import { env } from "@/env";

const { queryParams } = useQuery()

export default {
  name: 'AirdropsModal',
  props: {
    airdrops: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {
      isValid: true,
      data: {
        create: {
          text: "Create a ",
          linkText: "card draft.",
          linkData: 'CardCreator'
        },
        vote: {
          text: "Vote for a ",
          linkText: "card.",
          linkData: 'Vote'
        },
        play: {
          text: "Play the game.",
          linkText: "",
          linkData: ''
        },
        user: {
          text: "Create a user.",
          linkText: "",
          linkData: 'UserView'
        },
        buy: {
          text: "Buy a ",
          linkText: "boosterpack.",
          linkData: '' // TODO: Needs
        },
      }
    }
  },
  mounted() {
    this.getHeight()
  },
  methods: {
    close() {
      this.$emit('close')
    },
    getHeight() {
      fetch(env.rpcURL + "/status").then(response => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        return response.json()
      })
      .then(data => {
        queryParams().then(res => {
          this.isValid = (+data.result.sync_info.latest_block_height < +res.params.airDropMaxBlockHeight)
        })
      })
      .catch(error => console.log(error))
    }
  }
}

</script>
