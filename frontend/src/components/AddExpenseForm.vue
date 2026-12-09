<script setup>
import { ref } from "vue";

const emit = defineEmits(["add"]);

const note = ref("");
const amount = ref("");
const category = ref("Food");
const message = ref("");

function submit() {
  const amountCents = Math.round(Number(amount.value) * 100);

  if (note.value.trim() === "") {
    message.value = "Please write a note.";
    return;
  }
  if (Number.isNaN(amountCents) || amountCents <= 0) {
    message.value = "Amount must be more than 0.";
    return;
  }

  message.value = "";
  emit("add", {
    note: note.value.trim(),
    category: category.value,
    amountCents: amountCents,
  });
  note.value = "";
  amount.value = "";
  category.value = "Food";
}



</script>

<template>
  <section>
    <h2 class="mb-2 text-xl font-bold">Add an expense</h2>
    <form class="flex max-w-sm flex-col gap-2" @submit.prevent="submit">
      <label for="note" class="font-semibold">Note</label>
      <input id="note" v-model="note" type="text" placeholder="Lunch" class="border-2 border-black bg-white p-2" />

      <label for="amount" class="font-semibold">Amount</label>
      <input
        id="amount"
        v-model="amount"
        type="number"
        step="0.01"
        placeholder="4.50"
        class="border-2 border-black bg-white p-2"
      />

      <label for="category" class="font-semibold">Category</label>
      <select id="category" v-model="category" class="border-2 border-black bg-white p-2">
        <option>Food</option>
        <option>Transport</option>
        <option>Study</option>
        <option>Other</option>
      </select>

      <button type="submit" class="mt-2 bg-neutral-900 p-2 font-semibold text-white">Add</button>
      <p class="min-h-5 text-red-700">{{ message }}</p>
    </form>
  </section>
</template>
