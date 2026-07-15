<script setup>
    import { ref, onMounted } from 'vue'
    import axios from 'axios'
    import Button from 'primevue/button'

    const movies = ref([])
    const selectedMovie = ref('')
    const qwerty = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
    const incorrectGuesses = ref(0);
    const correctGuesses = ref([])
    const guesses = ref({})


    onMounted(async () => {
        const x = localStorage.getItem('movies');
        if(x) {
            movies.value = JSON.parse(x) ;
        }
        else {
            const  response = await axios.get('/movies.json')
            movies.value = response.data
            try {
                localStorage.setItem('movies', JSON.stringify(movies.value.slice(-100)))
            }
            catch(e) {console.log(e)}
        }
        const random = Math.floor(Math.random() * movies.value.length) + 1;
        console.log(random)
        console.log(movies.value[random])
        selectedMovie.value  = movies.value[random];
    })

    function guess(letter) {
        console.log(letter)
        if (qwerty.indexOf(letter) === -1) {
            return false
        }

        if( selectedMovie.value.title.toUpperCase().includes(letter) ) {
            correctGuesses.value.push(letter);
            guesses.value[letter] = 1;
        }
        else {
            incorrectGuesses.value =  incorrectGuesses.value + 1;
            guesses.value[letter] = 0
        }

    }
</script>

<template>
    <h1>hangman:  {{ selectedMovie.title }}</h1>
    <div class="container">

        <ul class="game">

            <li
                v-for="(letter, index) in selectedMovie.title"
                :key="index" class="letter" :class="{'space': letter === ' '}">
                    {{ correctGuesses.includes(letter.toUpperCase()) ? letter : '' }}
            </li>
        </ul>
        <div class = "hangman"><span v-for = "i in incorrectGuesses" ></span></div>
        <div class = "keyboard">
            <Button
                v-for="letter in qwerty"
                :key="letter"
                :label="letter"
                :disabled="guesses[letter] !== undefined"
                :severity="guesses[letter] === 0 ? 'secondary' :  guesses[letter]===1 ? 'success' : 'secondary'"
                outlined
                @click="guess(letter)"
            >{{ letter }}</Button>
        </div>
    </div>

</template>
<style lang="scss">
 .container{
    display: grid;
    grid-template-columns:  80% auto;
    gap: 20px;
    width: 90%;
    margin: 40px auto 0;
}
.game {
    list-style-type: none;
    display: flex;
    gap: 10px;
    margin: 0;
    padding: 0;
    height: 20px;
    .letter {
        width: 50px;
        justify-content: center;
        line-height: 1.5;
        height: 1.5rem;
        &:not(.space) {
            border-bottom: 1px solid black;
        }
    }
}
.keyboard{
    display:grid;
    grid-template-columns:repeat(7,1fr);
    gap:10px;
    margin-top:20px;

}

.keyboard button{
    height:50px;
}

.hangman {
    display: block;
    height: 300px;
    grid-row: span 2;
    border-left: 3px solid black;
    border-top: 3px solid black;
    position: relative;



    span {
        position: absolute;
        left: 50%;
        background: black;
        display: block;
        transform: translate(-50%);
        transition: 1s ease;

        &:nth-child(1) {
            content: "";
            display: block;
            position: absolute;
            width: 4px;
            height: 20px;
            background: black;
            left: 50%;
            top: 0;

        }
        &:nth-child(2) {
            height: 50px;
            width: 50px;
            border-radius: 50%;
            top: 20px;
        }
        &:nth-child(3) {
            top: 70px;
            width: 3px;
            height: 100px;
        }
        &:nth-child(4) {
            top: 82px;
            width: 3px;
            height: 50px;
            transform: rotate(45deg);
            transform-origin: top center;
        }
        &:nth-child(5) {
            top: 82px;
            width: 3px;
            height: 50px;
            transform: rotate(-45deg);
            transform-origin: top center;
        }
        &:nth-child(6) {
            top: 169px;
            width: 3px;
            height: 50px;
            transform: rotate(-45deg);
            transform-origin: top center;
        }
        &:nth-child(7) {
            top: 169px;
            width: 3px;
            height: 50px;
            transform: rotate(-45deg);
            transform-origin: top center;
        }
    }

}
</style>