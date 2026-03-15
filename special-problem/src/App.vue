<template>
  <v-app>
    <v-main class="app-main">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts"></script>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
  padding: 0;
}

.v-application,
.v-application__wrap {
  min-height: 100vh;
}

.app-main {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: rgb(var(--v-theme-background));
  padding-top: 16px;
}
</style>
