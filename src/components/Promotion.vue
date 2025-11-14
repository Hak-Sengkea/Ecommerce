<script setup>
import { defineProps, ref, watchEffect } from 'vue'
import Button from './Button.vue'

const props = defineProps({
  imgLink: {
    type: String,
    default: 'ingredient'
  },
  title: {
    type: String,
    default: 'Everyday Fresh & Clean with Our Products'
  },
  btColor: {
    type: String,
    default: 'bg-green-500'
  },
  hoverColor: {
    type: String,
    default: 'hover:bg-green-400'
  }
})

// Reactive image URL
const imgUrl = ref('')

const shopNow = () => {
  alert("Let's shop: " + props.title);
}
// Load image dynamically using import()
watchEffect(async () => {
  try {
    const img = await import(`../assets/img/bg/${props.imgLink}.png`)
    imgUrl.value = img.default
  } catch (e) {
    console.error('Image not found:', props.imgLink, e)
    imgUrl.value = ''
  }
})
</script>

<template>
  <div
    class="relative sm:w-full sm:h-60 w-1/6 h-auto rounded-xl overflow-hidden bg-white shadow-md"
  >
    <!-- Actual image -->
    <img
      v-if="imgUrl"
      :src="imgUrl"
      alt="Category Image"
      class="w-full h-full object-fit"
    />

    <!-- Overlay gradient -->
    <div class="absolute inset-0 "></div>

    <!-- Text + Button -->
    <div class="absolute bottom-6 left-6 text-white py-4">
      <p class="w-2/3 sm:text-2xl text-gray-800 text-xl font-semibold leading-tight mb-10">
        {{ title }}
      </p>
      <Button @click="shopNow" :bgColor="btColor" :hoverColor="hoverColor" />
    </div>
  </div>
</template>
