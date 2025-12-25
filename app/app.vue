<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
    <ModalsContainer />
  </div>
</template>

<script setup lang="ts">
import { ModalsContainer } from 'vue-final-modal'
</script>

<style>
/* Critical CSS to prevent FOUC */
html {
  background-color: #f9fafb;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
}
</style>
