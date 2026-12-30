<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import InfomactionUser from "@/components/InfomactionUser.vue";
import { currentUser, logout } from "@/utils/auth.js";

const router = useRouter();
const showUserInfo = ref(false);

const links =[
  {to: "/", label: "Dashboard"},
  {to: "/transactions", label: "Transactions"},
  {to: "/transactions/new", label: "+ Add"},
]

function handleLogout() {
  showUserInfo.value = false;
  logout();
  router.replace({ name: "login" });
}
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-amber-50 text-neutral-900">
    <header class="border-b-4 border-black bg-neutral-900 text-white">
      <div class="mx-auto flex max-w-3xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <RouterLink to="/" class="flex items-center gap-3">
          <span
            class="grid size-11 shrink-0 place-items-center border-2 border-black bg-yellow-300 text-2xl font-bold text-black shadow-[3px_3px_0_#fff]"
            aria-hidden="true">$</span>
          <span>
            <span class="block text-xl leading-tight font-bold">Expense Tracker</span>
            <span class="block text-sm text-neutral-400">Track where your money goes</span>
          </span>
        </RouterLink>

        <nav v-if="currentUser" aria-label="Main" class="flex flex-wrap gap-2">
          <RouterLink v-for="link in links" :key="link.to" :to="link.to"
            class="border-2 border-transparent px-3 py-1.5 text-sm font-semibold hover:border-white aria-[current=page]:border-black aria-[current=page]:bg-yellow-300 aria-[current=page]:text-black">
            {{ link.label }}
          </RouterLink>
          <div class="relative">
            <button type="button"
              class="border-2 border-transparent px-3 py-1.5 text-sm font-semibold hover:border-white"
              :aria-expanded="showUserInfo" @click="showUserInfo = !showUserInfo">
              {{ currentUser.name }}
            </button>
            <InfomactionUser v-if="showUserInfo" :user="currentUser" @logout="handleLogout" />
          </div>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-3xl flex-1 p-5">
      <RouterView />
    </main>

    <footer class="border-t-2 border-black px-5 py-4 text-center text-sm text-neutral-600">
      Expense Tracker &middot; amounts are stored in whole cents
    </footer>
  </div>
</template>