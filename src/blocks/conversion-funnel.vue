<script setup lang="ts">
import BlankBlock from "./blank-block.vue"

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Воронка конверсии" @back="emit('back')" />
</template>
