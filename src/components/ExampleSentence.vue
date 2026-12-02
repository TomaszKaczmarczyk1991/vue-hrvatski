<template>
  <!-- Miejsce na przykład jest zarezerwowane od początku (min-height), a zawartość
       tylko się pojawia (opacity), więc karta nie "skacze" przy odsłanianiu. -->
  <div
    v-if="example"
    class="example"
    :class="{ visible }"
    :aria-hidden="!visible"
  >
    <div class="example-label">Przykład</div>

    <p class="example-hr"><template v-for="(part, i) in hrParts" :key="'h' + i"><mark v-if="part.hit">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></p>

    <p class="example-pl"><template v-for="(part, i) in plParts" :key="'p' + i"><mark v-if="part.hit">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></p>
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

.example.visible {
  opacity: 1;
  transform: translateY(0);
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

/* Wyróżnione słówko: chorwackie wyraźnie, polskie delikatnie */
.example-hr mark {
  background: transparent;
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

@media (max-width: 500px) {
  .example {
    min-height: 96px;
    margin-top: 16px;
    padding-top: 12px;
  }

  .example-hr {
    font-size: 15px;
  }

  .example-pl {
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .example {
    transform: none;
  }
}
</style>