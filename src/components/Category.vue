<script setup>
import { defineProps, ref, watchEffect } from 'vue';

const props = defineProps({
  imgLink: { type: String, default: 'orange' },
  description: { type: String, default: 'Cake & Milk' },
  amount: { type: Number, default: 14 },
  border: {type: String,default: "border-red-500"},
  bg: {type: String,default: "bg-green-50"}
});

// Reactive image URL
const imgUrl = ref('');

// Load image dynamically using import()
watchEffect(async () => {
  try {
    imgUrl.value = (await import(`../assets/img/${props.imgLink}.png`)).default;
  } catch (e) {
    console.error('Image not found:', props.imgLink, e);
    imgUrl.value = ''; // fallback if image not found
  }
});
</script>

<template>
  <div :class="`w-28 md:w-36 lg:w-44 flex flex-col justify-between border ${border} ${bg} text-center rounded-xl p-4 shadow-sm hover:shadow-md transition`">
    <img v-if="imgUrl" class="w-20 md:w-26 lg:w-30 mx-auto mb-3" :src="imgUrl" alt="Product Image" />
    <p class="font-bold text-sm">{{ description }}</p>
    <p class="text-xs text-gray-600 mb-2">{{ amount }} items</p>
  </div>
</template>
