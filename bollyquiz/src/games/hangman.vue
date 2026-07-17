<script setup>
    import { ref,computed,  onMounted } from 'vue'
    import axios from 'axios'
    import Button from 'primevue/button'
    import ConfirmDialog from 'primevue/confirmdialog';
    import { useConfirm } from "primevue/useconfirm";
    import { addScore } from '../stores/scoreStore'

    const movies = ref([])
    const qwerty = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
    const selectedMovie = ref('');
    const incorrectGuesses = ref(0);
    const correctGuesses = ref([])
    const guesses = ref({})
    const confirm = useConfirm();
    const uniqueLetters = ref(0)
    const points = ref(0);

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
        newGame()
    })

    const scoring = () => {
        points.value = Math.max(0, 10 + uniqueLetters.value  - (2 * (incorrectGuesses.value)))
        console.log(points.value)
        addScore(points.value);
    }
    const newGame = () => {

        const random = Math.floor(Math.random() * movies.value.length) + 1;
        selectedMovie.value  = movies.value[random].title;
        maskMovie();
        incorrectGuesses.value = 0;
        correctGuesses.value = [];
        guesses.value = {};
        points.value = 0;
    }

    const maskMovie = () => {
        const movieTitle = selectedMovie.value.toUpperCase();
        uniqueLetters.value = movieTitle.split('').filter(letter => /[A-Z]/.test(letter))
            .reduce((unique, char) => {
                return unique.includes(char) ? unique : unique + char;
            }, "").length;
    }
    const selectedMovieMasked = computed(() => {

        if (!selectedMovie.value ) {
            return []; // Return an empty array so v-for doesn't crash
        }

        const movieTitle = selectedMovie.value.toUpperCase();
        return movieTitle.split('').map(letter => {

            // Check if the character is a standard English letter (A-Z, a-z)
            const isALetter = /[A-Z]/.test(letter);

            //  If it's a special char/number, reveal it immediately
            if (!isALetter) return letter;

            // For normal letters, reveal only if guessed, else show underscore
            return correctGuesses.value.includes(letter) ? letter : '';
        });
    });

    const gameover = () => {
        confirm.require({
            message: 'You lost! Play again?',
            header: 'Game Over',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Restart',
            rejectLabel: 'Cancel',
            accept: () => {
                restartGame()
            },
            reject: () => {}
        })
    }

    const gameWon = () => {
        confirm.require({
            message: 'You Won! Score : ' + points.value,
            header: 'Game Won',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Next',
            rejectLabel: 'Cancel',
            accept: () => {

                newGame()
            },
            reject: () => {}
        })
    }

    function guess(letter) {

        if (qwerty.indexOf(letter) === -1) {
            return false
        }
        if( selectedMovie.value.toUpperCase().indexOf(letter) > -1 ) {
            correctGuesses.value = [...correctGuesses.value, letter];
            guesses.value = { ...guesses.value, [letter]: 1 }
            console.log(uniqueLetters.value)
            if(correctGuesses.value.length == uniqueLetters.value) {
                scoring();
                gameWon();
            }
        }
        else {
            incorrectGuesses.value++;
            guesses.value = { ...guesses.value, [letter]: 0 };

            if (incorrectGuesses.value === 7) setTimeout(() => gameover(),500);
        }

    }
</script>

<template>
    <h1>hangman:  {{ selectedMovie }}</h1>

    <div class="container" v-if = 'selectedMovie'>

        <ul class="game">

            <li
                v-for="(letter, index) in selectedMovieMasked"
                :key="index" class="letter" >{{ letter }}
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
    <ConfirmDialog></ConfirmDialog>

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
    flex-wrap: wrap;
    .letter {
        width: 50px;
        justify-content: center;
        line-height: 1.5;
        height: 1.5rem;
        &:empty {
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

        &:nth-child(1) {
            content: "";
            display: block;
            position: absolute;
            width: 4px;
            height: 20px;
            background: black;
            left: 50%;
            top: 0;
            opacity: 1;

        }
        &:nth-child(2) {
            height: 50px;
            width: 50px;
            border-radius: 50%;
            top: 20px;
            opacity: 1;
        }
        &:nth-child(3) {
            top: 70px;
            width: 3px;
            height: 100px;
            opacity: 1;
        }
        &:nth-child(4) {
            top: 82px;
            width: 3px;
            height: 50px;
            transform: rotate(45deg);
            transform-origin: top center;
            opacity: 1;
        }
        &:nth-child(5) {
            top: 82px;
            width: 3px;
            height: 50px;
            transform: rotate(-45deg);
            transform-origin: top center;
            opacity: 1;
        }
        &:nth-child(6) {
            top: 169px;
            width: 3px;
            height: 50px;
            transform: rotate(-45deg);
            transform-origin: top center;
            opacity: 1;
        }
        &:nth-child(7) {
            top: 169px;
            width: 3px;
            height: 50px;
            transform: rotate(45deg);
            transform-origin: top center;
            opacity: 1;
        }
    }

}
</style>