<template>
  <b-container>
    <b-row class="my-2 text-center">
      <b-col>
        Standoff
      </b-col>
      <b-col cols="10">
        <b-progress :value="80" :max="100" variant="primary" show-progress></b-progress>
      </b-col>
    </b-row>

    <b-row class="my-2 text-center">
      <b-col>
        Bank Robbery
      </b-col>
      <b-col cols="10">
        <b-progress :value="100" :max="100" variant="success" show-progress></b-progress>
      </b-col>
    </b-row>

    <b-row class="my-2 text-center">
      <b-col>
        Car Chase
      </b-col>
      <b-col cols="10">
        <b-progress :value="25" :max="100" variant="warning" show-progress></b-progress>
      </b-col>
    </b-row>

    <b-row class="my-2 text-center">
      <b-col>
        Jail
      </b-col>
      <b-col cols="10">
        <b-progress :value="50" :max="100" variant="danger" show-progress></b-progress>
      </b-col>
    </b-row>
  </b-container>
</template>
