<script>
export default {
  data() {
    return {
      announcementText: ''
    }
  },
  methods: {
    onSubmit() {
      this.$emit('announcementPosted', this.announcementText);
    }
  }
}
</script>

<template>
  <input type="text" v-model="announcementText">
  <button v-on:click="onSubmit">Post Announcement</button>
</template>
