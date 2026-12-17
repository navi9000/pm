<script setup lang="ts">
import BlankBlock from "./blank-block.vue"

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Калькулятор штата" @back="emit('back')" />
</template>
