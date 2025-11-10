<script setup>
import { defineProps } from 'vue';
import 'primeicons/primeicons.css'

defineProps({
  bgColor: {type: String,default: "bg-green-500"},
  hoverColor: {type: String,default: "hover:bg-green-50"}
})
</script>

<template>
  <div :class="`w-1/4 flex justify-between items-center ${bgColor} ${hoverColor} rounded-lg gap-1 px-2 py-2`">
    <button>
      <p class="text-sm">Shop now</p>
    </button>
    <i class="pi pi-arrow-right text-xs"></i>
  </div>
</template>