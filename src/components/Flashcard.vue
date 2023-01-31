<script>
export default {
  data() {
    return {
      buttonText: 'Show Answer',
      isAnswerShowing: false
    }
  },
  methods: {
    toggleAnswer() {
      this.isAnswerShowing = !this.isAnswerShowing;

      if (this.isAnswerShowing) {
        this.buttonText = "Show Question"
      } else {
        this.buttonText = "Show Answer"
      }
    }
  }
}
</script>

<template>
  <div class="card">
    <div id="question" class="text" v-if="!isAnswerShowing">
      <slot name="question"></slot>
    </div>
    <div id="answer" class="text" v-show="isAnswerShowing">
      <slot name="answer"></slot>
    </div>
    <button v-on:click="toggleAnswer">{{ buttonText }}</button>
  </div>
</template>

<style scoped>
.card {
  width: 100%;
  height: 100vh;
  padding: 1em;

  display: flex;
  flex-direction: column;
}
.text {
  font-size: 16pt;
  flex-grow: 1;

  display: flex;
  align-items: center;
}

button {
  flex-grow: 0;
  align-self: flex-end;
}
</style>
