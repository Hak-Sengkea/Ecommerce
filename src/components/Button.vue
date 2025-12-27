<script setup>
import { defineProps } from 'vue';
import 'primeicons/primeicons.css'

defineProps({
  bgColor: {type: String,default: "bg-green-500"},
})
</script>

<template>
  <div :class="`w-1/3 lg:w-1/2 flex justify-between items-center ${bgColor} rounded-lg gap-1 px-2 py-2`">
    <button>
      <p class="text-sm">Shop now</p>
    </button>
    <i class="pi pi-arrow-right text-xs"></i>
  </div>
</template>