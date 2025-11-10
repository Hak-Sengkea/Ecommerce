<script setup>
import Promotion from './Promotion.vue';

const promotions = [
  {imgLink:'Vegetables' , title: 'Make Your breakfast Healthy and Easy' , btColor: 'bg-green-500'},
  {imgLink:'Dairy' , title: 'Make Your breakfast Healthy and Easy' },
  {imgLink:'ingredient' , title: 'Make Your breakfast Healthy and Easy' , btColor: 'bg-pink-500' , hoverColor: 'hover:bg-pink-400'},

]

</script>

<template>
<div class="grid sm:grid-rows-3 md:grid-rows-2 lg:grid-cols-3 p-4 gap-2">
  <Promotion v-for="(promotion,index) in promotions"
    :key="index"
    :imgLink="promotion.imgLink"
    :title="promotion.title"
    :btColor="promotion.btColor"
    :hoverColor="promotion.hoverColor"
  />
</div>
</template>