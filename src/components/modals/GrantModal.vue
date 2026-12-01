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
            Grant Authz Rights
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
          Query Grants to
          <input
            v-model="qgrantee"
            type="text"
            class="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-white/30 transition focus:border-cc-yellow/60 focus:outline-none focus:ring-0"
          >
          <button
            class="rounded-full bg-cc-yellow px-5 py-2 text-sm font-semibold text-black transition hover:brightness-110"
            @click="getGrants"
          >
            Get
          </button>
          <div
            align="left"
            class="w-full space-y-2"
          >
            <div
              v-for="(gt, i) in grants"
              :key="gt"
              class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <div
                class="cursor-pointer text-white/80 transition hover:text-white"
                @click="show_extra[i] = !show_extra[i]"
              >
                Grant
                <a class="font-medium text-cc-yellow">{{ getShowName(gt.authorization.msg) }}</a>
              </div>
              <button
                class="rounded-full border border-cc-red/40 bg-cc-red/15 px-4 py-1.5 text-xs font-semibold text-red-200 transition hover:bg-cc-red/30"
                @click="revoke(gt.authorization.msg)"
              >
                Rewoke
              </button>
              <div
                v-show="show_extra[i]"
                class="w-full text-xs text-white/50"
              >
                Expires at: <a class="text-white/70">{{ gt.expiration }}</a>
              </div>
            </div>
          </div>
          <br>
          Grant action
          <select
            v-model="grant"
            class="rounded-lg border border-white/10 bg-cc-surface py-2 pl-3 pr-8 text-sm text-white focus:border-cc-yellow/60 focus:ring-0"
          >
            <option
              v-for="option, i in options"
              :key="i"
              :value="option[1]"
            >
              {{ option[0] }}
            </option>
          </select>
          to
          <input
            v-model="grantee"
            type="text"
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

<script lang="ts">
import { useAddress } from "@/def-composables/useAddress";
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { useTx } from "@/def-composables/useTx";
import { useQuery } from "@/def-composables/useQuery";
import { validAddress } from "@/utils/validation";

export default {
  name: 'GrantModal',
  props: {
  },
  setup() {
    const { loggedIn } = useLoggedIn()
    const { address } = useAddress()
    const { queryGrants, queryGranterGrants, queryGranteeGrants } = useQuery()
    const { grantAuthz, revokeAuthz } = useTx()

    return { loggedIn, address, queryGrants, queryGranterGrants, queryGranteeGrants, grantAuthz, revokeAuthz }
  },
  data() {
    return {
      options: [
        ["vote", "/DecentralCardGame.cardchain.cardchain.MsgVoteCard"],
        ["add artwork", "/DecentralCardGame.cardchain.cardchain.MsgAddArtwork"],
        ["save card content", "/DecentralCardGame.cardchain.cardchain.MsgSaveCardContent"],
        ["play game", "/DecentralCardGame.cardchain.cardchain.MsgConfirmMatch"]],
      grant: "",
      grantee: this.getGrantee(),
      qgrantee: this.getGrantee(),
      warningText: "",
      grants: new Array<any>(),
      show_extra: new Array<boolean>(),
      saved_grantee: "",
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
        if (this.getGrantee()) {
          this.getGrants()
        }
      }
    },
    getShowName(name: string) {
      for (var i = 0; i<this.options.length; i++) {
        if (this.options[i][1] == name) {
          return this.options[i][0]
        }
      }
      return ""
    },
    revoke(msg:string) {
      this.revokeAuthz(this.address, this.saved_grantee, msg, res => {
        console.log("revoke res", res)
        this.getGrants()
      }, _=> {})
    },
    getGrants() {
      if (!validAddress(this.qgrantee)) {
        this.warningText = "Input a proper address!"
        return
      }
      this.queryGranteeGrants(this.qgrantee)
      .then(grants => {
        console.log("grants", grants)
        this.grants = grants.grants
        this.saved_grantee = this.qgrantee
        this.show_extra = []
        for (var i = 0; i<this.grants.length; i++) {
          this.show_extra.push(false)
        }
      })
    },
    close() {
      this.$emit('close')
    },
    send() {
      if (! this.grant) {
        this.warningText = "Choose an action!"
        return
      }
      if (!validAddress(this.grantee)) {
        this.warningText = "Input a proper address!"
        return
      }
      this.warningText = ""
      localStorage.authzAddress = this.grantee
      console.log("authz address from localstorage", localStorage.authzAddress)

      
      this.grantAuthz(this.address, this.grantee, this.grant, 
        res => {
          if (this.getGrantee()) {
            this.getGrants()
          }
          console.log(res)
        },
        err => {
          console.error(err)
        })
    },
    getGrantee() {
      return localStorage.authzAddress
    }
  }
}

</script>
