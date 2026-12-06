<template>
  <div
    class="word-wrapper"
    @pointerdown="handlePointerDown"
    @pointerup="handlePointerUp"
  >
    <div
      class="card"
      @click="handleCardClick"
    >
      <div class="category">
        {{ currentWord.category }}
      </div>

      <div class="word">
        {{ props.mode === 'hr-pl' ? currentWord.hr : currentWord.pl }}
      </div>

      <div class="divider"></div>

      <div class="translation-area">
        <div
          class="translation"
          :class="{ visible: showTranslation }"
        >
          <span v-if="showTranslation">
            {{ props.mode === 'hr-pl' ? currentWord.pl : currentWord.hr }}
          </span>

          <span v-else>
            Kliknij, aby zobaczyć tłumaczenie
          </span>
        </div>
      </div>

      <!-- Przykład wysuwa się po 2 s od odsłonięcia tłumaczenia -->
      <ExampleSentence
        :example="currentExample"
        :visible="exampleVisible"
        slide
        slow
      />
    </div>

    <!-- Licznik słówek -->
    <WordCounter :count="pool.length" />

    <!-- Mobile -->
    <div class="interaction-hints">
      <div class="hint">
        <ArrowUpDown
          :size="15"
          :stroke-width="1.8"
        />
        <span>Swipe up / down — następne / poprzednie</span>
      </div>

      <div class="hint">
        <MousePointerClick
          :size="15"
          :stroke-width="1.8"
        />
        <span>Kliknij kartę — pokaż tłumaczenie</span>
      </div>
    </div>

    <!-- Desktop -->
    <div class="keyboard-hints">
      <div class="keyboard-title">
        <Keyboard
          :size="14"
          :stroke-width="1.8"
        />
        <span>Skróty klawiszowe</span>
      </div>

      <div class="keyboard-shortcuts">
        <div class="shortcut">
          <kbd>←</kbd>
          <span>Poprzednie</span>
        </div>

        <div class="shortcut">
          <kbd>→</kbd>
          <span>Następne</span>
        </div>

        <div class="shortcut">
          <kbd>Enter</kbd>
          <span>Tłumaczenie</span>
        </div>

        <div class="shortcut">
          <kbd>Esc</kbd>
          <span>Menu</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import {
  ArrowUpDown,
  Keyboard,
  MousePointerClick
} from 'lucide-vue-next'

import { words } from '../data/words.js'
import { getExample } from '../data/examples.js'

import WordCounter from './WordCounter.vue'
import ExampleSentence from './ExampleSentence.vue'

const emit = defineEmits(['back'])

const props = defineProps({
  mode: {
    type: String,
    required: true
  },
  categories: {
    type: Array,
    default: null
  }
})

// Ile ostatnich słówek pamiętamy do cofania
const MAX_HISTORY = 200

// Dotknięcie z ruchem do 24 px nadal jest tapnięciem (palec zawsze trochę
// drży); swipe zaczyna się dopiero od 70 px
const TAP_SLOP = 24
const SWIPE_DISTANCE = 70

function shuffle(array) {
  const shuffled = [...array]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}

// Filtrujemy słówka po wybranych kategoriach (jeśli podano).
// Jeśli lista kategorii jest pusta/nie podano, używamy całej bazy
// jako zabezpieczenia, żeby ćwiczenie nigdy nie zostało bez danych.
const pool = props.categories && props.categories.length
  ? words.filter((w) => props.categories.includes(w.category))
  : words

const activeWords = pool.length ? pool : words

// Talia jest tasowana raz na starcie (i ponownie dopiero po przejściu
// przez wszystkie słówka); deckIndex wskazuje, które słówko losujemy dalej
let deck = shuffle(activeWords)
let deckIndex = 0

const currentWord = ref(deck[deckIndex])
const showTranslation = ref(false)

// Przykładowe zdanie do bieżącego słówka (null, gdy go nie ma)
const currentExample = computed(() => getExample(currentWord.value.id))

// Najpierw widać samo tłumaczenie, a przykład wysuwa się dopiero po chwili
const EXAMPLE_DELAY_MS = 2000
const exampleVisible = ref(false)
let exampleTimer = null

function clearExampleTimer() {
  if (exampleTimer) {
    clearTimeout(exampleTimer)
    exampleTimer = null
  }
}

watch(showTranslation, (shown) => {
  clearExampleTimer()

  // Nowe słówko albo ukryte tłumaczenie: przykład natychmiast się zwija
  if (!shown) {
    exampleVisible.value = false
    return
  }

  if (!currentExample.value) return

  exampleTimer = setTimeout(() => {
    exampleVisible.value = true
    exampleTimer = null
  }, EXAMPLE_DELAY_MS)
})

// Historia obejrzanych słówek pozwala cofać się swipe'em w dół. Po
// cofnięciu swipe w górę prowadzi z powrotem po tych samych słówkach,
// a dopiero na końcu historii losujemy nowe z talii.
let history = [currentWord.value]
let historyPos = 0

let pointerStartY = 0
let pointerStartX = 0
let pointerStartedOnCard = false

// Czy ostatnie dotknięcie było tapnięciem (mały ruch), a nie przeciągnięciem
let gestureWasTap = true

function drawFromDeck() {
  deckIndex++

  if (deckIndex >= deck.length) {
    const lastWord = history[history.length - 1]

    do {
      deck = shuffle(activeWords)
    } while (
      deck.length > 1 &&
      deck[0].id === lastWord.id
    )

    deckIndex = 0
  }

  return deck[deckIndex]
}

function showWord(word) {
  currentWord.value = word
  showTranslation.value = false
}

function getNextWord() {
  // Wcześniej cofnęliśmy się: wracamy po tych samych słówkach
  if (historyPos < history.length - 1) {
    historyPos++
    showWord(history[historyPos])
    return
  }

  const word = drawFromDeck()

  history.push(word)

  if (history.length > MAX_HISTORY) {
    history.shift()
  }

  historyPos = history.length - 1

  showWord(word)
}

function getPreviousWord() {
  // Pierwsze zapamiętane słówko: nie ma do czego wracać
  if (historyPos === 0) return

  historyPos--
  showWord(history[historyPos])
}

function handlePointerDown(event) {
  pointerStartY = event.clientY
  pointerStartX = event.clientX
  pointerStartedOnCard = Boolean(event.target.closest?.('.card'))
  gestureWasTap = true
}

function handlePointerUp(event) {
  const deltaY = event.clientY - pointerStartY // dodatnie: palec w dół
  const deltaX = Math.abs(event.clientX - pointerStartX)

  gestureWasTap = Math.abs(deltaY) <= TAP_SLOP && deltaX <= TAP_SLOP

  // Swipe up: następne słówko
  if (-deltaY > SWIPE_DISTANCE && -deltaY > deltaX) {
    getNextWord()
    return
  }

  // Swipe down: poprzednie słówko
  if (deltaY > SWIPE_DISTANCE && deltaY > deltaX) {
    getPreviousWord()
    return
  }

  // Tapnięcie na karcie: odsłaniamy tłumaczenie od razu przy puszczeniu
  // palca, bez czekania na zdarzenie click (przeglądarka potrafi je
  // pominąć lub opóźnić, gdy palec choć trochę się przesunął)
  if (gestureWasTap && pointerStartedOnCard) {
    showTranslation.value = true
  }
}

function handleCardClick() {
  // Ścieżka zapasowa (np. technologie asystujące bez zdarzeń pointer).
  // Po przeciągnięciu tłumaczenia nie odsłaniamy.
  if (gestureWasTap) {
    showTranslation.value = true
  }
}

function handleKeydown(event) {
  // Następne słowo
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    getNextWord()
  }

  // Poprzednie słowo
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    getPreviousWord()
  }

  // Tłumaczenie
  if (event.key === 'Enter') {
    event.preventDefault()
    showTranslation.value = true
  }

  // Powrót do menu
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('back')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  clearExampleTimer()
})
</script>

<style scoped>
.word-wrapper {
  width: 100%;
  min-height: 100vh;

  /* Zakotwiczone od góry (z odstępem zbliżonym do wyśrodkowania): gdy wysuwa
     się przykład, karta rośnie tylko w dół, a słowo i tłumaczenie stoją w miejscu */
  padding-top: clamp(24px, calc(50vh - 160px), 240px);

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;

  gap: 24px;

  touch-action: none;
}

.card {
  width: 380px;
  min-height: 240px;
  padding: 36px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  background: #1e1e24;
  border: 1px solid #2f2f38;
  border-radius: 24px;

  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);

  text-align: center;
  user-select: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  opacity: 0;
  animation: card-in 0.8s ease-out forwards;
  animation-delay: 0.15s;
}

.category {
  margin-bottom: 24px;

  font-size: 12px;
  font-weight: 600;
  color: #8f8f9d;

  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.word {
  font-size: 40px;
  font-weight: 700;
  color: #f5f5f7;
  letter-spacing: -0.5px;
}

.divider {
  width: 45px;
  height: 2px;
  margin: 20px 0;

  background: #44444f;
}

.translation-area {
  width: 280px;
  height: 32px;

  display: flex;
  justify-content: center;
  align-items: center;
}

.translation {
  font-size: 14px;
  color: #666672;

  opacity: 0.7;
  transform: translateY(3px);

  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.translation.visible {
  font-size: 20px;
  color: #b8b8c2;

  opacity: 1;
  transform: translateY(0);
}

.translation span {
  display: block;
}

/* Mobile hints */
.interaction-hints {
  display: none;
}

/* Desktop keyboard hints */
.keyboard-hints {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  margin-top: -8px;

  color: #666672;
}

.keyboard-title {
  display: flex;
  align-items: center;
  gap: 6px;

  font-size: 11px;
  font-weight: 500;

  text-transform: uppercase;
  letter-spacing: 0.8px;

  opacity: 0.7;
}

.keyboard-shortcuts {
  display: flex;
  align-items: center;
  gap: 16px;
}

.shortcut {
  display: flex;
  align-items: center;
  gap: 7px;

  font-size: 12px;
  color: #6f6f7b;
}

kbd {
  min-width: 26px;
  height: 24px;
  padding: 0 7px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  background: #24242c;
  border: 1px solid #383842;
  border-bottom-color: #454550;
  border-radius: 6px;

  box-shadow: 0 2px 0 #15151a;

  color: #b8b8c2;

  font-family: inherit;
  font-size: 11px;
  font-weight: 600;
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: translateY(14px) scale(0.98);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 500px) {
  .word-wrapper {
    min-height: 100dvh;
    padding: 16px;
    padding-top: clamp(16px, calc(50dvh - 140px), 200px);
  }

  .card {
    width: calc(100vw - 32px);
    min-height: 220px;
    padding: 30px 20px;
  }

  .word {
    font-size: 34px;
  }

  .translation-area {
    width: 260px;
  }

  /* Ukryj legendę klawiatury na mobile */
  .keyboard-hints {
    display: none;
  }

  /* Mobilne podpowiedzi */
  .interaction-hints {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    margin-top: -8px;

    color: #666672;
  }

  .hint {
    display: flex;
    align-items: center;
    gap: 7px;

    font-size: 11px;
    white-space: nowrap;

    opacity: 0.75;
  }
}
</style>