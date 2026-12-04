<template>
  <FadeTeaserSmall class="text-center">
    <HeadingContentComponent heading-class="text-cc-red">
      <template #heading>
        Authenticate Gameclient
      </template>
      <template #content>
        <div class="mx-auto max-w-lg rounded-2xl border border-cc-red/30 bg-cc-red/10 px-5 py-4 text-base text-white/80">
          <p><b class="text-white">Important:</b> Only if you've been prompted by the gameclient</p>
          <p>to open this page, ELSE close this page!</p>
        </div>
        <br>
        <div
          v-if="loggedIn"
          class="flex justify-center"
        >
          <div v-if="state.currentState == CurrentState.NONE">
            <p class="text-white">Authenticate gameclient?</p>
            <br>
            <BaseCCButton
              class="text-lg"
              :type="Color.RED"
              @click="sendTransActions"
            >
              Authenticate
            </BaseCCButton>
          </div>
          <div v-else-if="state.currentState == CurrentState.LOADING">
            <p>Authenticating...</p>
            <img
              alt="loading spinner"
              :src="spinner"
              class="mx-auto w-24 p-4"
            >
          </div>
          <div v-else-if="state.currentState == CurrentState.DONE">
            <p class="font-semibold text-cc-teal">Gameclient Authenticated!</p>
            <p>You can now close this page</p>
          </div>
        </div>
        <div v-else>
          <p class="text-white">Please log in to authenticate</p>
          <SignupComponent />
        </div>
      </template>
    </HeadingContentComponent>
  </FadeTeaserSmall>
</template>
<script setup lang="ts">
import { useLoggedIn } from "@/def-composables/useLoggedIn";
import { useTx } from "@/def-composables/useTx";
import { useRoute, useRouter } from "vue-router";
import { onMounted, reactive } from "vue";
import { validAddress } from "@/utils/validation";
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import FadeTeaserSmall from "@/components/elements/Teaser/FadeTeaserSmall.vue";
import spinner from "@/assets/spinner.svg";
import { Color } from "@/components/utils/color";
import HeadingContentComponent from "@/components/elements/Teaser/TeaserHeader.vue";
import SignupComponent from "@/components/elements/Login/SignupComponent.vue";

enum CurrentState {
  NONE,
  LOADING,
  DONE,
}

const { loggedIn } = useLoggedIn();
const { authzGameclient } = useTx();
const route = useRoute();
const router = useRouter();

const initialState: {
  currentState: CurrentState;
} = {
  currentState: CurrentState.NONE,
};

const state = reactive(initialState);

onMounted(() => {
  if (
    !route.params.authzAddress ||
    !validAddress(route.params.authzAddress.toString())
  ) {
    redirect();
  }
});

const sendTransActions = () => {
  state.currentState = CurrentState.LOADING;
  authzGameclient(
    route.params.authzAddress.toString(),
    () => {
      state.currentState = CurrentState.DONE;
    },
    console.log,
  );
};

const redirect = () => {
  router.push({ name: "NotFound" });
};
</script>
