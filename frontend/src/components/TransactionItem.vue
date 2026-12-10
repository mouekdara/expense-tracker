<script setup>
import { formatMoney } from "../utils/money.js";

defineProps({
  transaction: { type: Object, required: true },
});
const emit = defineEmits(["delete"]);

</script>

<template>
  <li class="mb-2 flex items-center justify-between gap-3 border-2 border-black bg-white px-4 py-3">
    <span class="flex-1 font-semibold">{{ transaction.note }}</span>
    <span class="text-sm text-neutral-600">{{ transaction.category }}</span>
    <span class="font-bold" :class="transaction.type === 'income' ? 'text-green-700' : 'text-red-600'">
      {{ transaction.type === "income" ? "+" : "-" }}{{ formatMoney(transaction.amountCents) }}
    </span>
    <button class="border-2 border-black px-3 py-1 text-sm hover:bg-gray-200" type="button" @click="emit('delete', transaction.id)">Delete</button>
  </li>
</template>
