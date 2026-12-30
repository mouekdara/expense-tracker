<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { login } from "@/utils/auth.js";

const email = ref("");
const password = ref("");
const router = useRouter();

function handleLogin() {
  login(email.value);
  router.replace({ name: "dashboard" });
}
</script>

<template>
  <section class="mx-auto max-w-sm">
    <h2 class="mb-4 text-2xl font-bold">Log in</h2>

    <form class="flex flex-col gap-2 border-2 border-black bg-white p-5 shadow-[4px_4px_0_#000]"
      @submit.prevent="handleLogin">
      <label for="email" class="font-semibold">Email</label>
      <input id="email" v-model="email" type="email" placeholder="you@example.com" autocomplete="email" required
        class="border-2 border-black bg-white p-2" />

      <label for="password" class="font-semibold">Password</label>
      <input id="password" v-model="password" type="password" placeholder="••••••••" autocomplete="current-password"
        required
        class="border-2 border-black bg-white p-2" />

      <button type="submit" class="mt-2 bg-neutral-900 p-2 font-semibold text-white">Log in</button>
    </form>
  </section>
</template>