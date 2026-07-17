import { reactive, ref } from 'vue'

export const score = ref(0);

export const addScore = (points) => {
    if(isNaN(points)) return;
    score.value = score.value + points;
    saveToCookie(score.value)
};

const saveToCookie = (value) => {
  document.cookie = `user_score=${value}; path=/; max-age=31536000; SameSite=Strict`
}

const getCookie = () => {
  const value = `; ${document.cookie}`
  const parts = value.split(`; user_score=`)
  return parts.length === 2 ? parseInt(parts.pop().split(';').shift(), 10) : 0
}

export function resetScore() {
  score.value = 0
  saveToCookie(0)
}

score.value = getCookie()