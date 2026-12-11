<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import CategoryFilter from "../components/CategoryFilter.vue";
import TransactionList from "../components/TransactionList.vue";
import { useTransactionsStore } from "@/stores/transactions.js";

const store = useTransactionsStore();
const route = useRoute();
const router = useRouter();
const search = ref("");
const selectedType = ref("All");
const loading = ref(true);
const loadError = ref("");
const selectedCategory = computed(() =>
  typeof route.query.category === "string" ? route.query.category : "All",
);
const categories = computed(() => [...new Set(store.items.map((tx) => tx.category))]);
const visible = computed(() => {
  const searchTerm = search.value.trim().toLowerCase();
  return store.items.filter((tx) => {
    const matchesCategory =
      selectedCategory.value === "All" || tx.category === selectedCategory.value;
    const matchesType = selectedType.value === "All" || tx.type === selectedType.value;
    const matchesSearch = tx.note.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesType && matchesSearch;
  });
});

function changeCategory(category) {
  router.push({ query: category === "All" ? {} : { category } });
}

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
        <input id="search" v-model="search" type="search" placeholder="Search by note"
          class="border-2 border-black bg-white p-2" />
      </div>

      <div class="flex flex-col gap-1">
        <label for="type" class="font-semibold">Type</label>
        <select id="type" v-model="selectedType" class="border-2 border-black bg-white p-2">
          <option value="All">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>
      <div class="flex flex-col gap-1">
        <label for="category" class="font-semibold">Category</label>
      <CategoryFilter
        :categories="categories"
        :selected="selectedCategory"
        @change="changeCategory"
      />
      </div>
    </div>
    <p v-if="loading">Loading transactions...</p>
    <p v-else-if="loadError" class="text-red-700">{{ loadError }}</p>
    <TransactionList v-else @delete="store.remove" :transactions="visible" />
  </section>
</template>