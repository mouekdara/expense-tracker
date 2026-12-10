<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import CategoryFilter from "../components/CategoryFilter.vue";
import TransactionList from "../components/TransactionList.vue";
import { filterByCategory } from "../utils/transactions.js";

const route = useRoute();
const router = useRouter();

const transactions = ref([]);
onMounted(async () => {
  transactions.value = await loadTransactions();
});
defineProps({
  transactions: { type: Array, required: true },
});
const selected = computed(() => route.query.category || "All");
const categories = computed(() => [...new Set(transactions.value.map((tx) => tx.category))]);
const visible = computed(() =>
  selected.value === "All" ? transactions.value : filterByCategory(transactions.value, selected.value),
);

function changeCategory(category) {
  router.push({ query: category === "All" ? {} : { category: category } });
}
</script>


<template>
  <section>
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 class="text-2xl font-bold">All transactions</h2>
      <RouterLink to="/transactions/new" class="bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">
        + Add transaction
      </RouterLink>
    </div>

    <div class="mb-4 flex flex-col gap-3 sm:flex-row">
      <div class="flex flex-1 flex-col gap-1">
        <label for="search" class="font-semibold">Search</label>
        <input id="search" type="search" placeholder="Search by note"
          class="border-2 border-black bg-white p-2" />
      </div>

      <div class="flex flex-col gap-1">
        <label for="type" class="font-semibold">Type</label>
        <select id="type" class="border-2 border-black bg-white p-2">
          <option>All</option>
          <option>Income</option>
          <option>Expense</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label for="category" class="font-semibold">Category</label>
        <select id="category" class="border-2 border-black bg-white p-2">
          <option>All</option>
          <option>Food</option>
          <option>Transport</option>
          <option>Study</option>
          <option>Other</option>
        </select>
      </div>
    </div>
    <transaction-list :transactions="visible" />
  </section>
</template>