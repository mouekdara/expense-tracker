<script setup>
defineProps({
  categories: {type: Array, required: true},
  selected: {type: String, default: "All"}
});
const emit = defineEmits(["change"]);


</script>
<template>
  <label class="mb-4 flex items-center gap-2">
    <span class="font-semibold">Category</span>
    <select
      class="border-2 border-black bg-white p-2"
      :value="selected"
      @change="emit('change', $event.target.value)"
    >
      <option>All</option>
      <option v-for="category in categories" :key="category">{{ category }}</option>
    </select>
  </label>
</template>