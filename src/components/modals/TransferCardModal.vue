<template>
  <div class="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-white/70 [&>br]:hidden">
    <p class="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cc-yellow">
      Transfer Card
    </p>
    <br>
    This will transfer the Card Prototype to someone else permanently
    <div
      class="mt-4 w-full"
    >
      <input
        v-model="state.recipient"
        class="cc-input w-full"
        placeholder="Add the receiver's wallet address"
        maxLength="41"
      >
    </div>
    <div v-if="!state.validAddress"
      class="mt-2 text-xs font-medium text-red-400 [&>br]:hidden">
      <br>
      ADDRESS IS INVALID
    </div>
    <div class="mt-5">
      <BaseCCButton
        :type="Color.RED"
        @click="transfer()"
      >
        Transfer Card
      </BaseCCButton>
    </div>
  </div>
</template>

<script setup lang=ts>

import { validAddress } from "@/utils/validation";
import { reactive } from "vue";
import { useTx } from "@/def-composables/useTx";
import { Color } from "@/components/utils/color";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";

const { transferCard } = useTx()

const emit = defineEmits(["close"]);

const initialState: {
  recipient: string;
  validAddress: boolean;
} = {
  recipient: "",
  validAddress: true,
};

const state = reactive(initialState);

const props = withDefaults(
  defineProps<{
    card: number;
  }>(),
  {
    card: () => -1,
  },
);

const transfer = () => {
  if (validAddress(state.recipient)) {
    state.validAddress = true
    transferCard(props.card, 
                state.recipient,
                _ => {
                  emit("close");
                },
                err => {
                  console.error("Transfer failed: ", err)
                });
  }
  else {
    state.validAddress = false
  }
}

</script>