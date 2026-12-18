<script setup lang="ts">
import { ArrowLeftOutlined } from "@ant-design/icons-vue"

defineProps<{ title: string }>()
const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <main class="blank-block">
    <header class="blank-block-header">
      <h1>{{ title }}</h1>
      <a-button class="blank-block-back" @click="emit('back')">
        <ArrowLeftOutlined />
        К разделам
      </a-button>
    </header>
    <slot />
  </main>
</template>

<style scoped>
.blank-block {
  display: flex;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(24px, 4vw, 48px);
  border-radius: 19px;
  background: #1d2724;
}

.blank-block-header {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.blank-block-header h1 {
  margin: 0;
  color: #f5f4ed;
  font-size: clamp(32px, 4.6vw, 54px);
  font-weight: 640;
  letter-spacing: -0.065em;
  line-height: 1.05;
}

.blank-block-back.ant-btn {
  flex: 0 0 auto;
  height: 40px;
  border-color: rgba(235, 239, 230, 0.3);
  border-radius: 6px;
  color: #ecf0e8;
  background: transparent;
  font-size: 11px;
}

.blank-block-back.ant-btn:hover {
  border-color: #d5ef66;
  color: #d5ef66;
  background: transparent;
}

.blank-block-back :deep(.anticon) {
  margin-right: 8px;
}

@media (max-width: 700px) {
  .blank-block {
    min-height: 60vh;
    padding: 24px;
  }

  .blank-block-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .blank-block-header h1 {
    font-size: clamp(32px, 9vw, 46px);
  }
}
</style>
