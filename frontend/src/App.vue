<script setup>
import { ref, computed, onMounted } from "vue";
import SummaryCards from "./components/SummaryCards.vue";
import TransactionList from "./components/TransactionList.vue";
import AddExpenseForm from "./components/AddExpenseForm.vue";
import { removeTransaction, summarize, addTransaction } from "./utils/transactions.js";

const transactions = ref([]);
const loadError = ref("");

const summary = computed(() => summarize(transactions.value));

async function loadTransactions() {
    const res = await fetch("/transactions.json");
    console.log("loadTransactions result:", res);
    if (!res.ok)
    { throw new Error("Could not load transactions.(status: " + res.status + ")");
  }
  return await res.json();
} 

onMounted(async () => {
  try {
    transactions.value = await loadTransactions();
  } catch (error) {
    loadError.value = error.message;
  }
});
  


function handleAdd(data) {
  const tx = {
    id: Date.now(),
    note: data.note,
    category: data.category,
    type: "expense",
    amountCents: data.amountCents,
  };
  transactions.value = addTransaction(transactions.value, tx);
}

function handleDelete(id){
  transactions.value = removeTransaction(transactions.value, id);
}
</script>

<template>
  <header class="bg-neutral-900 p-5 text-white">
    <h1 class="mb-1 text-2xl font-bold">Expense Tracker</h1>
    <p>Track where your money goes</p>
  </header>
  <main class="mx-auto max-w-3xl p-5">
    <p v-if="loadError" class="text-red-600">{{ loadError }}</p>
    <SummaryCards :summary="summary" />
    <TransactionList :transactions="transactions" @delete="handleDelete" />
    <AddExpenseForm @add="handleAdd" />
  </main>
</template>
