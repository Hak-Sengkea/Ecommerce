<script setup>
import { defineProps, computed } from 'vue';  // Add computed import

const props = defineProps({
  img: { type: String, default: 'orange' },
  title: { type: String, default: 'Cake & Milk' },
  productCount: { type: Number, default: 14 },
  color: { type: String, default: "bg-green-50" }
});

const imgSrc = computed(() => {
  if (!props.img) return '';  // Fallback for missing img
  // Replace backslashes and prepend backend base URL (adjust for production)
  return `http://localhost:3000/${props.img.replace(/\\/g, '/')}`;
});
</script>

<template>
  <div :class="`w-28 md:w-36 lg:w-44 flex flex-col justify-between text-center rounded-xl p-4 shadow-sm hover:shadow-md transition ${color}`">
    <img class="w-20 md:w-26 lg:w-30 mx-auto mb-3" :src="imgSrc" alt="Product Image" />
    <p class="font-bold text-sm">{{ title }}</p>
    <p class="text-xs text-gray-600 mb-2">{{ productCount }} items</p>
  </div>
</template>