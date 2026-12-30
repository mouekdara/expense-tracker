<script setup>
defineProps({
  user: {
    type: Object,
    required: true,
  },
});

defineEmits(["logout"]);
</script>

<template>
  <section class="absolute right-0 top-full z-10 mt-2 w-64 border-2 border-black bg-white p-4 text-neutral-900 shadow-[4px_4px_0_#000]"
    aria-label="User information">
    <h2 class="text-lg font-bold">{{ user.name }}</h2>
    <p class="mb-4 break-all text-sm text-neutral-600">{{ user.email }}</p>
    <button type="button" class="w-full bg-neutral-900 px-3 py-2 text-sm font-semibold text-white"
      @click="$emit('logout')">
      Log out
    </button>
  </section>
</template>
