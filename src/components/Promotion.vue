<script setup>
import { defineProps, computed } from 'vue'
import Button from './Button.vue'

const props = defineProps({
  imgLink: {
    type: String,
    default: 'ingredient',
  },
  title: {
    type: String,
    default: 'Make your Breakfast\nHealthy and Easy',
  },
  btColor: {
    type: String,
    default: 'bg-green-500',
  },
  bgColor: {
    type: String,
    default: 'bg-pink-500', // soft pink background similar to design
  },
  url: {
    type: String,
    default: '#',
  },
})

const imgSrc = computed(() => {
  if (!props.imgLink) return ''
  return `http://localhost:3000/${props.imgLink.replace(/\\/g, '/')}`
})

const shopNow = () => {
  alert("Let's shop: " + props.title)
}
</script>

<template>
  <div
    :class="`flex items-center justify-between rounded-xl px-10 py-8 shadow-md ${bgColor}`"
  >
    <!-- LEFT TEXT SECTION -->
    <div class="w-1/2">
      <p class="text-2xl font-semibold text-gray-800 leading-snug whitespace-pre-line mb-6">
        {{ props.title }}
      </p>

      <Button @click="shopNow" :bgColor="props.btColor" text="Shop Now" />
    </div>

    <!-- RIGHT IMAGE SECTION -->
    <div class="w-1/2 flex justify-end">
      <img
        v-if="imgSrc"
        :src="imgSrc"
        alt="Promotion Image"
        class="h-56 object-contain drop-shadow-md"
      />
    </div>
  </div>
</template>
