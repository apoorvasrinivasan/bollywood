<script setup>
import { ref } from 'vue'
import Menubar from 'primevue/menubar';
import { score } from '../stores/scoreStore'


const items = ref([
    {
        label: 'Home',
        icon: 'pi pi-home',
        route : 'Home',
        command: () => {
            console.log('Home clicked')
        }
    },
    {
        label: 'Hangman',
        icon: 'pi pi-video',
        route : 'HangmanRoute',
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
  <Menubar :model="items">
    <template #item="{ item, props}">
    <router-link v-if="item.route" v-slot="{ href, navigate }" :to="{name:item.route}"  class="p-menuitem-link" >

          <span :class="item.icon" />
          <span class="ml-2">{{ item.label }}</span>

    </router-link>
    </template>
    <template #end>
        <div class="flex align-items-center gap-2">
            Score : {{ score }}
        </div>
    </template>
  </Menubar>
</template>
<style lang="scss">
  .p-menuitem-link {
    text-decoration: none;
    color: inherit;
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: .9em;
    padding: 5px 20px;
    border-radius: 5px;

    &.p-active {
      color: #035840;
      background-color: #ecfdf5;
      &:hover {
        background-color: #dff3ea;
      }
    }
}
</style>