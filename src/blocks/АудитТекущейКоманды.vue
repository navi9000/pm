<script setup lang="ts">
import BlankBlock from "./BlankBlock.vue"

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Аудит текущей команды" @back="emit('back')" />
</template>
