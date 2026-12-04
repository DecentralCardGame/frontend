<template>
  <div class="flex flex-col min-h-[80vh] sm:min-h-[85vh] px-4 py-12">
    <div class="my-auto mx-auto w-full max-w-md text-center">
      <div class="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-10 sm:px-10 text-white">
        <h2 class="text-3xl sm:text-4xl font-bold tracking-tight pb-2">
          {{ isSignUpRequired ? "Sign up" : "Log in" }}
        </h2>
        <SignupComponent />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import SignupComponent from "@/components/elements/Login/SignupComponent.vue";
import { useLogin } from "@/def-composables/useLogin";

const { isSignUpRequired } = useLogin();
</script>
