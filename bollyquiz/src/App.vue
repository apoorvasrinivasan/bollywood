<script setup>
import Nav from './components/Navigation.vue'
import { titles, fetchMovies, isReady } from './stores/movieStore'
import { onMounted } from 'vue';
onMounted(async () => {
    await fetchMovies()
    console.log("movies agayi kya")
    console.log(titles.value)
    console.log(isReady.value)
})
</script>
<template>
  <Nav/>
  <template v-if="isReady">
    <router-view />
  </template>
</template>
