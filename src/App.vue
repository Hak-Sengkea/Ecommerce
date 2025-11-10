<script setup>
import Categories from '@/components/Categories.vue';
import Promotions from './components/Promotions.vue';
</script>

<template>
<Categories :limit="8"/>
<Promotions/>
</template>
