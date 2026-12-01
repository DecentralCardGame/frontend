<template>
  <div>
    <BaseCCButton
      v-if="!isSignUpRequired"
      @click="login"
    >
      Login with keplr
    </BaseCCButton>
    <div v-else>
      <div
        v-if="isKeplrAvailable"
        class="flex flex-col justify-center"
      >
        <p class="py-6 text-white/65 leading-relaxed">
          You have to sign up first
        </p>
        <vue-hcaptcha
          :sitekey="state.siteKey"
          class="mx-auto"
          @verify="onVerify"
        />
      </div>
      <div v-else>
        <p class="py-6 text-white/65 leading-relaxed">
          To log in you first need download and install the
          <a
            href="https://www.keplr.app"
            class="font-medium text-cc-yellow underline-offset-4 hover:underline"
          >keplr wallet</a>
          browser extension
        </p>
        <a
          href="https://www.keplr.app/download"
          class="mx-auto inline-block"
        >
          <BaseCCButton :type="Color.TEAL"> Download Keplr</BaseCCButton>
        </a>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import BaseCCButton from "@/components/elements/CCButton/BaseCCButton.vue";
import VueHcaptcha from "@hcaptcha/vue3-hcaptcha";
import useKeplr from "@/def-composables/useKeplr";
import { useLogin } from "@/def-composables/useLogin";
import { onMounted, reactive } from "vue";
import { env } from "@/env";
import { Color } from "@/components/utils/color";

const { isKeplrAvailable } = useKeplr();
const { checkSignUpRequired, login, isSignUpRequired, onVerify } = useLogin();

const initialState: {
  siteKey: string;
} = {
  siteKey: env.faucetSiteKey,
};

const state = reactive(initialState);

onMounted(checkSignUpRequired);
</script>
