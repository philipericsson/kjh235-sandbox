<script setup>
defineProps({
  announcement: {
    type: String,
    required: true
  }
})
</script>

<template>
  <p>{{ announcement }}</p>
</template>
