<script setup>
import { ref } from 'vue'
import Menubar from 'primevue/menubar';

const items = ref([
    {
        label: 'Home',
        icon: 'pi pi-home',
        command: () => {
            console.log('Home clicked')
        }
    },
    {
        label: 'Movies',
        icon: 'pi pi-video'
    },
    {
        label: 'Quiz',
        icon: 'pi pi-star'
    },
    {
        label: 'Leaderboard',
        icon: 'pi pi-trophy'
    }
])
</script>
<template>

  <!-- <h1>hello navigation</h1> -->
  <Menubar :model="items" />
</template>