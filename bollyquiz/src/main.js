import { createApp } from 'vue'
import './style.css'
import App from './App.vue';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'
import router from './components/routes.js'

const app = createApp(App);

app.use(PrimeVue, {theme:{preset: Aura}});
app.use(router);
app.mount('#app')
