<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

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
