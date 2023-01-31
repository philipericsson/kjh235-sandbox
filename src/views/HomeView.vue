<script setup>
import Flashcard from '@/components/Flashcard.vue'
</script>

<template>
  <Flashcard>
    <template #question>
      Who is Cornell University named after?
    </template>
    <template #answer>
      <div style="display: flex; flex-direction: row; gap: 0.5em; align-items: center;">
      <img style="width: 100px;" alt="Photo of Ezra Cornell" :src="`${baseDir}images/Ezra_Cornell.jpg`">
      <strong>Ezra Cornell</strong>
      </div>
    </template>
  </Flashcard>
</template>
