<script setup>
import TransactionItem from "./TransactionItem.vue";

defineProps({
  transactions: { type: Array, required: true },
});

const emit = defineEmits(["delete"]);
</script>

<template>
  <section>
    <h2 class="mb-2 text-xl font-bold">Recent transactions</h2>
    <p v-if="transactions.length === 0" class="mb-2 text-neutral-600">No transactions yet.</p>
    <ul v-else>
    
      <TransactionItem v-for="tx in transactions" 
      :key="tx.id" 
      :transaction="tx" 
      @delete="(id) => emit('delete', id)" />
    </ul>
  </section>
</template>
