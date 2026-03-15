<template>
  <v-overlay
    :value="isLoading"
    z-index="9999999">
    <v-progress-circular
      indeterminate
      size="64" />
  </v-overlay>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const isLoading = computed(() => store.getters['Loading/isLoading'])
</script>

<style lang="scss" scoped>
</style>
