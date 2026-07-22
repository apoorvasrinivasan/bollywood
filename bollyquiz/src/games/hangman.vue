<script setup>
    import { ref,computed,  onMounted } from 'vue'
    import axios from 'axios'
    import Button from 'primevue/button'
    import ConfirmDialog from 'primevue/confirmdialog';
    import { useConfirm } from "primevue/useconfirm";
    import { addScore } from '../stores/scoreStore'
    import { onKeyStroke } from '@vueuse/core'

    const movies = ref([])
    const qwerty = 'QWERTYUIOPASDFGHJKLZXCVBNM'.split('')
    const selectedMovie = ref('');
    const incorrectGuesses = ref(0);
    const correctGuesses = ref([])
    const grid = ref([])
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

    onKeyStroke(
        (e) => /^[a-zA-Z]$/.test(e.key),
        (e) => {
            const pressedLetter = e.key.toUpperCase();
            console.log(pressedLetter)
            if (guesses.value[pressedLetter] === undefined) {
                guess(pressedLetter);
            }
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
        boxlogic();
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
    const boxlogic = () => {
        const movieTitle = selectedMovie.value.toUpperCase();
        grid.value = movieTitle.split(' ').reduce((prev, word) => {
            let row = prev.length - 1;
            let remaining = 10 - prev[row].join(' ').length
            const wordLength = word.length;


            const x = remaining - wordLength;
            if(x >= 0) { // there is space in first row.
                prev[row].push(word);
                remaining = x - 1 //for space ;
            }
            else { // change rows.
                prev.push([word]);
                row++;
                remaining = 10 - wordLength;
            }
            return prev;
        }, [[]])
        .map(row => {
            const word = row.join(' ');
            const spaceLength = 10 - word.length ;
            return (spaceLength === 0) ? word :
                (spaceLength%2 === 0 ) ? ' '.repeat(spaceLength/2) + word + ' '.repeat(spaceLength/2) :
                 ' '.repeat((spaceLength -1) /2) + word + ' '.repeat((spaceLength + 1)/2 )
        })

    }
    const selectedMovieMasked = computed(() => {

        if (!selectedMovie.value ) {
            return []; // Return an empty array so v-for doesn't crash
        }
        return grid.value.map(row=>{
            return row.split('').map(letter => {
                const isALetter = /[A-Z]/.test(letter);
                const value =   isALetter ? (correctGuesses.value.includes(letter) ? letter : '') : letter;
                return value
            })

        })
    });

    const gameover = () => {
        confirm.require({
            message: `You lost! The word was ${selectedMovie.value} Play again?`,
            header: 'Game Over',
            icon: 'pi pi-exclamation-triangle',
            acceptLabel: 'Restart',
            rejectLabel: 'Cancel',
            accept: () => {
                newGame()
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
    <!-- <h1>hangman:  {{ selectedMovie }}</h1> -->

    <div class="container" v-if = 'selectedMovie'>
        <ul class="game">

            <template
                v-for="(box, i) in selectedMovieMasked" :key = 'i'>

                <li v-for="(letter, index) in box"
                    class="box"

                    :class="letter === '' ? 'unused' : 'reveal'"

                >{{letter}}</li>
            </template>

            <!-- <li
                v-for="(status, index) in selectedMovieMasked"
                :key="index" class="box" :class="{'unused': status.status ==0}" >{{ status.letter }} -->
            <!-- </li> -->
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
    grid-template-columns:  auto 150px;
    gap: 20px 100px;
    width: 90%;
    margin: 40px auto 0;
}
.game {
    list-style-type: none;
    display: grid;
    margin: 0;
    padding: 0;
    grid-template-columns: repeat(10, 1fr);
    border-radius: 10px;
    gap: 2px;

    li.box {

            border: 2px solid #766060;
            height: 50px;
            font-size: 22px;
            line-height: 50px;
            border-radius: 8px;
            box-shadow: 1px 1px #a8a8a8c2;

        &.unused {
            background: #00a975;
        }
    }
}
.keyboard{
    display:grid;
    grid-template-columns:repeat(10,1fr);
    gap:13px;
    margin-top:20px;

    button{
        height:30px;
        font-size: 0.8em;
    }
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