<script>
import moment from 'moment';

export default {
  data() {
    return {
      announcementText: ''
    }
  },
  methods: {
    onSubmit() {
      this.$emit('announcementPosted', {
        text: this.announcementText,
        time: moment().format("LLLL")
      });
    }
  }
}
</script>

<template>
  <input type="text" v-model="announcementText">
  <button v-on:click="onSubmit">Post Announcement</button>
</template>

<style>
input {
  border: 1px solid black;
  border-radius: 3px;
  padding: 10px;
  font-size: 20px;
}

button {
  border: 1px solid black;
  border-radius: 3px;
  padding: 10px;
  margin-left: 15px;
  font-size: 20px;
}
</style>
