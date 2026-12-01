<template>
  <ModalFrame
    :heading="state.card.CardName"
    class="max-w-[100rem]"
    @close="emit('close')"
  >
    <div
      class="flex flex-col gap-8 text-white lg:flex-row lg:items-start lg:justify-center lg:gap-10"
    >
      <div class="mx-auto w-full max-w-xs lg:mx-0 lg:w-80 lg:shrink-0">
        <p
          v-if="state.card.FlavourText"
          class="text-center max-w-xs pb-6 mx-auto text-sm leading-relaxed text-white/60"
        >
          <i>"{{ state.card.FlavourText }}"</i>
        </p>
        <div>
          <CardComponent
            class="block"
            :model="state.card"
            :image-u-r-l="state.card.image"
          />
        </div>
      </div>

      <div
        v-show="!state.isTransferModalVisible"
        class="min-w-0 rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:max-w-sm [&>br]:hidden"
      >
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-cc-yellow">
          Advanced Card Information
        </p>
        <br>
        <p class="mt-3 break-words text-sm leading-7 text-white/70">
          Card id: {{ id }}<br>
          Votepool: {{ state.card.votePool.normalize().pretty() }} <br>
          Status: {{ state.card.status }} <br>
          Notes: {{ state.card.notes }} <br>
          Owner:
          <CompactAddressComponent :addr="state.card.owner" />
          <br>
          Artist:
          <CompactAddressComponent :addr="state.card.artist" />
        </p>
        <br>
        <p class="mt-6 border-t border-white/10 pt-5 text-xs font-semibold uppercase tracking-[0.2em] text-cc-yellow">
          Latest Voting Results
        </p>
        <p class="mt-3 text-sm leading-7 text-white/70">
          Inappropriate Votes: {{ state.card.inappropriateVotes }} <br>
          Underpowered Votes: {{ state.card.underpoweredVotes }} <br>
          Overpowered Votes: {{ state.card.overpoweredVotes }} <br>
          Fair Enough Votes: {{ state.card.fairEnoughVotes }} <br>
          Nerflevel: {{ state.card.nerflevel }} <br>
        </p>
        <br>
      </div>

      <div
        v-show="!state.isTransferModalVisible"
        class="min-w-0 lg:max-w-sm"
      >
        <KeywordComponent :card="state.card" />
      </div>

      <TransferCardModal
        v-show="state.isTransferModalVisible"
        :card="String(props.id)"
        @close="closeModal"
      />


    </div>
    <div
      class="mt-8 flex flex-col flex-wrap items-center gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end"
    >
      <router-link :to="{ path: '/cardview/' + props.id }">
        <BaseCCButton
          :type="Color.RED"
        >
          Card URL
        </BaseCCButton>
      </router-link>
      <BaseCCButton
        v-if="isOwner || isArtist"
        :type="Color.RED"
        @click="edit()"
      >
        Edit card
      </BaseCCButton>
      <BaseCCButton
        v-if="isOwner"
        :type="Color.RED"
        @click="showTransferModal()"
      >
        Transfer card
      </BaseCCButton>
    </div>
  </ModalFrame>
</template>

<script setup lang="ts">
import CardComponent from "@/components/elements/CardComponent.vue";
import TransferCardModal from "@/components/modals/TransferCardModal.vue";
import KeywordComponent from "@/components/elements/KeywordComponent.vue";
import { useAddress } from "@/def-composables/useAddress";
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { Card } from "@/model/Card";
import { useCardCreatorCards } from "@/def-composables/useCardCreatorCards";
import { computed, onMounted, reactive, watch } from "vue";
import { useRouter } from "vue-router";
import { useCards } from "@/def-composables/useCards";
import CompactAddressComponent from "@/components/elements/CompactAddressComponent.vue";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import { Color } from "@/components/utils/color";
import ModalFrame from "@/components/modals/ModalFrame.vue";

const { editCard } = useCardCreatorCards();
const { address } = useAddress();
const { loggedIn } = useLoggedIn();
const { getCard } = useCards();
const router = useRouter();
const emit = defineEmits(["close"]);

const initialState: {
  isTransferModalVisible: boolean;
  card: Card;
} = {
  isTransferModalVisible: false,
  card: new Card(),
};

const props = withDefaults(defineProps<{ id: number }>(), { id: -1 });

const state = reactive(initialState);
const isOwner = computed(
  () => state.card.owner === address.value && loggedIn.value,
);
const isArtist = computed(
  () => state.card.artist === address.value && loggedIn.value,
);

const checkAndLoadCard = () => {
  if (props.id != -1) {
    loadCard();
  }
};

onMounted(checkAndLoadCard);

watch(() => props.id, checkAndLoadCard);

const loadCard = async () => {
  state.card = await getCard(props.id)
};

const edit = () => {
  state.card.id = props.id;
  editCard.card.value = state.card;
  router.push("/cardCreator");
};
const showTransferModal = () => {
  state.isTransferModalVisible = true;
  console.log("modal?", state.isTransferModalVisible)
}
const closeModal = () => {
  state.isTransferModalVisible = false;
  loadCard();
};
</script>
