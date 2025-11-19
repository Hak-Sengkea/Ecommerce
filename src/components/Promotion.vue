<script setup>
import { defineProps, computed } from 'vue' // Added computed import
import Button from './Button.vue'

const props = defineProps({
  imgLink: {
    type: String,
    default: 'ingredient',
  },
  title: {
    type: String,
    default: 'Everyday Fresh & Clean with Our Products',
  },
  btColor: {
    type: String,
    default: 'bg-green-500',
  },
  bgColor: {
    type: String,
    default: 'bg-pink-100',
  },
  url: {
    type: String,
    default: '#',
  },
})

const imgSrc = computed(() => {
  if (!props.imgLink) return '' // Fixed: Use imgLink, not img
  // Replace backslashes and prepend backend base URL (adjust for production)
  return `http://localhost:3000/${props.imgLink.replace(/\\/g, '/')}`
})

const shopNow = () => {
  alert("Let's shop: " + props.title)
}
</script>

<template>
  <div
    :class="`relative sm:w-full sm:h-60 w-1/6 h-auto rounded-xl overflow-hidden ${bgColor} shadow-md`"
  >
    <!-- Image -->
    <img v-if="imgSrc" :src="imgSrc" alt="Promotion Image" class="w-full h-full object-cover" />

    <!-- Gradient overlay for better text visibility (adjust opacity/colors as needed) -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-40"></div>

    <!-- Text + Button -->
    <div class="absolute bottom-6 left-6 py-4 z-10">
      <!-- Removed text-white; added z-10 for layering -->
      <p class="w-2/3 sm:text-2xl text-gray-100 text-xl font-semibold leading-tight mb-10">
        <!-- Changed to light text for contrast on dark gradient -->
        {{ props.title }}
      </p>
      <Button @click="shopNow" :bgColor="props.btColor" />
    </div>
  </div>
</template>
