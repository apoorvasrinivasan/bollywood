import { reactive, ref } from 'vue'
import axios from 'axios'
export const titles = ref([]);
export const isReady = ref(false);

export const fetchMovies = async () => {
    console.log("askdjaksdjak")
    try {
        const  response = await axios.get('/titles.json')
        titles.value = response.data
        console.log("titles")
        console.log(titles);
        isReady.value = true
    } catch (error) {
        console.error('Error fetching movies:', error)
        isReady.value = true
    }
}

export const initialise =  () => {
    fetchMovies();
}
