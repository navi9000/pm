<script setup lang="ts">
import BlankBlock from "./blank-block.vue"

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Динамика потока" @back="emit('back')" />
</template>
