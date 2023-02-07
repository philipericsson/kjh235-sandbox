<script setup>
defineProps({
  announcement: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <p v-if="announcement.text">{{ announcement['time'] }} : {{ announcement.text }}</p>
</template>

<style>
p {
  font-weight: bold;
  font-size: 18pt;
}
</style>
