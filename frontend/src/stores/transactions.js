import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { addTransaction, removeTransaction, summarize } from "@/utils/transactions.js";

export const useTransactionsStore =
  defineStore("transactions", () => {
    const items = ref([]);
    const summary = computed(() => summarize(items.value));
    let loaded = false;

    async function load() {
      if (loaded) return;

      const res = await fetch("/transactions.json");
      if (!res.ok) {
        throw new Error("Could not load transactions (status " + res.status + ")");
      }

      items.value = await res.json();
      loaded = true;
    }
    function add(tx) {
      const id = items.value.reduce((maxId, item) => Math.max(maxId, item.id), 0) + 1;
      items.value = addTransaction(items.value, { ...tx, id, type: "expense" });
      console.log("Added transaction", tx, "with id", id , "Note:", tx.note,
         "Category:", tx.category);
    }
    function remove(id) {
      items.value = removeTransaction(items.value, id);
      console.log("Removed transaction with id", id, "new items:", items.value);
    }
    return { items, summary, load, add, remove };
  });
