<script setup>
import { onMounted } from "vue";
import SummaryCards from "@/components/SummaryCards.vue";
import TransactionList from "@/components/TransactionList.vue";
import AddExpenseForm from "@/components/AddExpenseForm.vue";
import { summarize } from "@/utils/transactions.js";
import { useTransactionsStore } from "@/stores/transactions.js";

const store = useTransactionsStore();

// // const loadError = ref("")
// const transactions = reactive([])

// async function loadTransactions() {
//     const res = await fetch("/transactions.json");
//     console.log(res)
//     console.log("Hello2")
//     if (!res.ok) {
//         throw new Error("Could not load transactions (status " + res.status + ")");
//     }

//     const json = await res.json();
//     console.log(json)
//     return json
// }


// onMounted(async () => {
//     try {
//         // transactions = await loadTransactions();
//         Object.assign(transactions, await loadTransactions())
//         console.log("Hello")
//         console.log(transactions)
//     } catch (error) {
//         loadError.value = error.message;
//     }
// });
// const addTranscation = (data) => {
//     transactions.push({
//         id: transactions[transactions.length - 1].id + 1,
//         ...data
//     })
// }

// const handleDelete = (id) => {
//     const itemIndex = transactions.findIndex((item) => item.id === id)
//     transactions.splice(itemIndex, 1)
// }


onMounted(() => store.load());

</script>
<template>
    <SummaryCards :summary="store.summary" />
    <TransactionList @delete="store.remove" :transactions="store.items" />
</template>