<script setup>
import { formatMoney } from "../utils/money.js";

defineProps({
  summary: { type: Object, required: true },
});
</script>

<template>
  <section class="mb-6 flex flex-col gap-4 sm:flex-row">
    <div class="flex-1 border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000]">
      <p class="mb-2 text-neutral-600">Balance</p>
      <p class="text-2xl font-bold">{{ formatMoney(summary.balanceCents) }}</p>
    </div>
    <div class="flex-1 border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000]">
      <p class="mb-2 text-neutral-600">Income</p>
      <p class="text-2xl font-bold text-green-700">{{ formatMoney(summary.incomeCents) }}</p>
    </div>
    <div class="flex-1 border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000]">
      <p class="mb-2 text-neutral-600">Expenses</p>
      <p class="text-2xl font-bold text-red-600">{{ formatMoney(summary.expensesCents) }}</p>
    </div>
    <p v-if="loadError" class="text-red-600">{{ loadError }}</p>
  </section>
</template>
