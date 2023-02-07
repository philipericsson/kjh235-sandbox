<script setup>
import InputAnnouncement from '@/components/InputAnnouncement.vue'
import Announcement from '@/components/Announcement.vue'
</script>

<script>
export default {
  data() {
    return {
      latestAnnouncement: ''
    }
  },
  methods: {
    handleAnnouncement(data) {
      this.latestAnnouncement = data
    }
  }
}
</script>

<template>
  <main>
    <InputAnnouncement v-on:announcementPosted="handleAnnouncement"/>
    <Announcement v-bind:announcement="latestAnnouncement" />
  </main>
</template>

<style>
#app > main > * {
  margin-bottom: 1em;
}
</style>
