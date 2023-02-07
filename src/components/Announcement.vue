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

<style>
p {
  font-weight: bold;
  font-size: 18pt;
}
</style>
