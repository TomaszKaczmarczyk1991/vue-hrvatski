<template>
  <!--
    Tryby:
    - slide: blok jest zwinięty do zera, a gdy visible = true, wysuwa się w dół
      i spycha to, co jest pod nim (np. przyciski). Używane w obu ćwiczeniach.
    - slide + slow: to samo, ale wolniej i z większymi opóźnieniami (fiszki).
    - domyślny (bez slide): miejsce zarezerwowane od początku, zawartość tylko
      się pojawia; obecnie nieużywany, zostawiony jako wariant.
  -->
  <div
    v-if="example"
    class="example"
    :class="{ visible, slide, slow }"
    :aria-hidden="!visible"
  >
    <div class="example-clip">
      <div class="example-body">
        <div class="example-label">Przykład</div>

        <p class="example-hr"><template v-for="(part, i) in hrParts" :key="'h' + i"><mark v-if="part.hit">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></p>

        <p class="example-pl"><template v-for="(part, i) in plParts" :key="'p' + i"><mark v-if="part.hit">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  // { hr, pl, mark?, markPl? } albo null, gdy słówko nie ma przykładu
  example: {
    type: Object,
    default: null
  },
  // true: pokazujemy zdanie (po odsłonięciu słówka / sprawdzeniu odpowiedzi)
  visible: {
    type: Boolean,
    default: false
  },
  // true: blok jest zwinięty, dopóki visible nie jest true, i wysuwa się z animacją
  slide: {
    type: Boolean,
    default: false
  },
  // true: wolniejsze wysuwanie i większe opóźnienia kolejnych elementów
  slow: {
    type: Boolean,
    default: false
  }
})

// Dzieli zdanie na trzy części: przed wyróżnieniem, samo wyróżnienie, po nim.
// Wyróżnienie szukamy bez rozróżniania wielkości liter.
function splitByMark(text, mark) {
  if (!mark) return [{ text, hit: false }]

  const index = text.toLowerCase().indexOf(mark.toLowerCase())

  if (index === -1) return [{ text, hit: false }]

  const end = index + mark.length

  return [
    { text: text.slice(0, index), hit: false },
    { text: text.slice(index, end), hit: true },
    { text: text.slice(end), hit: false }
  ].filter((part) => part.text !== '')
}

const hrParts = computed(() =>
  props.example ? splitByMark(props.example.hr, props.example.mark) : []
)

const plParts = computed(() =>
  props.example ? splitByMark(props.example.pl, props.example.markPl) : []
)
</script>

<style scoped>
.example {
  width: 100%;

  /* opóźnienie i czas "zakreślacza" pod wyróżnionym słówkiem */
  --mark-delay: 0.25s;
  --mark-dur: 0.6s;
}

.example-label {
  margin-bottom: 8px;

  color: #666672;

  font-size: 10px;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.example-hr {
  margin: 0;

  color: #f5f5f7;

  font-size: 17px;
  font-weight: 600;
  line-height: 1.35;
}

.example-pl {
  margin: 6px 0 0;

  color: #8f8f9d;

  font-size: 13px;
  line-height: 1.4;
}

/* Wyróżnione słówko: chorwackie ma "zakreślacz", który rysuje się od lewej;
   polskie jest tylko delikatnie podkreślone */
.example-hr mark {
  background:
    linear-gradient(transparent 62%, rgba(184, 184, 255, 0.3) 62%)
    no-repeat left bottom / 0% 100%;
  color: #b8b8ff;

  font-weight: 800;
}

.example-pl mark {
  background: transparent;
  color: #c9c9d4;

  font-weight: 600;

  text-decoration: underline dotted;
  text-underline-offset: 3px;
}

.example.visible .example-hr mark {
  animation: example-mark var(--mark-dur) ease-out var(--mark-delay) both;
}

/* ===== Tryb domyślny: zarezerwowane miejsce + płynne pojawianie ===== */

.example:not(.slide) .example-body {
  min-height: 92px;
  margin-top: 20px;
  padding-top: 14px;

  border-top: 1px solid #2f2f38;

  text-align: center;

  opacity: 0;
  transform: translateY(4px);

  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}

.example:not(.slide).visible .example-body {
  opacity: 1;
  transform: translateY(0);
}

/* ===== Tryb slide: wysuwanie z animacją wysokości ===== */

/* Wszystkie czasy w jednym miejscu. Zwykłe wysuwanie (wpisywanie słowa): */
.example.slide {
  --expand: 0.55s;   /* czas rozwijania wysokości */
  --rise: 0.5s;      /* czas wjazdu pojedynczego elementu */
  --d-line: 0.05s;   /* opóźnienie linii */
  --d-label: 0.15s;  /* opóźnienie etykiety "Przykład" */
  --d-hr: 0.25s;     /* opóźnienie zdania po chorwacku */
  --d-pl: 0.36s;     /* opóźnienie tłumaczenia */
  --mark-delay: 0.65s; /* opóźnienie zakreślacza */
  --line-dur: 0.6s;  /* czas rysowania linii */

  display: grid;
  grid-template-rows: 0fr;

  /* szybkie zwinięcie, gdy przechodzimy do następnego słówka */
  transition: grid-template-rows 0.22s ease;
}

/* Wysuwanie w fiszkach (szybkie). Zmieniaj tu liczby, żeby przyspieszyć
   lub zwolnić animację */
.example.slide.slow {
  --expand: 0.43s;
  --rise: 0.33s;
  --d-line: 0.06s;
  --d-label: 0.16s;
  --d-hr: 0.26s;
  --d-pl: 0.38s;
  --mark-delay: 0.63s;
  --line-dur: 0.3s;
  --mark-dur: 0.3s;
}

/* Rozwijanie przez animację wierszy siatki 0fr -> 1fr: wysokość płynnie rośnie
   do rzeczywistej wysokości zawartości, bez zgadywania pikseli */
.example.slide.visible {
  grid-template-rows: 1fr;

  transition: grid-template-rows var(--expand) cubic-bezier(0.22, 0.9, 0.25, 1);
}

.example.slide .example-clip {
  min-height: 0;
  overflow: hidden;
}

.example.slide .example-body {
  position: relative;

  margin-top: 18px;
  padding-top: 14px;

  text-align: center;
}

/* Linia nad przykładem rozsuwa się od środka */
.example.slide .example-body::before {
  content: '';

  position: absolute;
  top: 0;
  right: 0;
  left: 0;

  height: 1px;

  background: #2f2f38;

  transform: scaleX(0);
  transform-origin: center;
}

.example.slide.visible .example-body::before {
  animation: example-line var(--line-dur) ease-out var(--d-line) both;
}

/* Etykieta i oba zdania wjeżdżają jedno po drugim */
.example.slide .example-label,
.example.slide .example-hr,
.example.slide .example-pl {
  opacity: 0;
}

.example.slide.visible .example-label {
  animation: example-rise var(--rise) cubic-bezier(0.2, 0.8, 0.2, 1) var(--d-label) both;
}

.example.slide.visible .example-hr {
  animation: example-rise var(--rise) cubic-bezier(0.2, 0.8, 0.2, 1) var(--d-hr) both;
}

.example.slide.visible .example-pl {
  animation: example-rise var(--rise) cubic-bezier(0.2, 0.8, 0.2, 1) var(--d-pl) both;
}

@keyframes example-rise {
  from {
    opacity: 0;
    transform: translateY(12px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes example-line {
  from {
    transform: scaleX(0);
  }

  to {
    transform: scaleX(1);
  }
}

@keyframes example-mark {
  from {
    background-size: 0% 100%;
  }

  to {
    background-size: 100% 100%;
  }
}

@media (max-width: 500px) {
  .example:not(.slide) .example-body {
    min-height: 96px;
    margin-top: 16px;
    padding-top: 12px;
  }

  .example.slide .example-body {
    margin-top: 14px;
    padding-top: 12px;
  }

  .example-hr {
    font-size: 15px;
  }

  .example-pl {
    font-size: 12px;
  }
}

/* Bez animacji dla osób, które ją wyłączyły w systemie */
@media (prefers-reduced-motion: reduce) {
  .example.slide,
  .example.slide.visible {
    transition: none;
  }

  .example.slide.visible .example-label,
  .example.slide.visible .example-hr,
  .example.slide.visible .example-pl {
    animation: none;
    opacity: 1;
  }

  .example.slide.visible .example-body::before {
    animation: none;
    transform: scaleX(1);
  }

  .example.visible .example-hr mark {
    animation: none;
    background-size: 100% 100%;
  }

  .example:not(.slide) .example-body {
    transform: none;
  }
}
</style>