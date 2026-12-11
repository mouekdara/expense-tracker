<script setup>
import { onMounted, ref } from "vue";
import AddTransactionForm from "@/components/AddExpenseForm.vue";
import { useTransactionsStore } from "@/stores/transactions.js";

const store = useTransactionsStore();
const loading = ref(true);
const loadError = ref("");

onMounted(async () => {
  try {
    await store.load();
  } catch (error) {
    loadError.value = error instanceof Error ? error.message : "Could not load transactions.";
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <p v-if="loading">Loading transactions...</p>
  <p v-else-if="loadError" class="text-red-700">{{ loadError }}</p>
  <AddTransactionForm v-else @add="store.add" />
</template>
