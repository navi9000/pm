<script setup lang="ts">
import BlankBlock from "./blank-block.vue"

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Аудит текущей команды" @back="emit('back')">
    <div class="audit-content">
      <section class="response-metrics" aria-label="Скорость ответов">
        <article class="response-metric response-metric-primary">
          <span class="metric-label">МЕДИАНА ПЕРВОГО КАСАНИЯ</span>
          <strong>8ч 40 мин</strong>
          <span class="metric-caption">до первого ответа</span>
        </article>
        <article class="response-metric">
          <strong>6%</strong>
          <span>получают ответ за 15 минут</span>
        </article>
        <article class="response-metric">
          <strong>34%</strong>
          <span>получают ответ за 3 рабочих часа</span>
        </article>
        <article class="response-metric automation-metric">
          <strong>65%</strong>
          <span>обращений сначала обрабатывает автоматика</span>
          <small>Человек подключается позже или не подключается вовсе</small>
        </article>
      </section>

      <aside class="audit-conclusion" aria-label="Вывод">
        <span class="conclusion-label">ВЫВОД</span>
        <p>
          Большинство обращений поступает вечером, уже вне рабочего времени.
          Поэтому менеджеры отвечают на следующий день — это слишком долго и
          приводит к потере клиентов.
        </p>
      </aside>
    </div>
  </BlankBlock>
</template>

<style scoped>
.audit-content {
  display: flex;
  width: 100%;
  min-height: 0;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  gap: clamp(24px, 4vh, 38px);
  margin-top: clamp(26px, 5vh, 48px);
}

.response-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid rgba(235, 239, 230, 0.12);
  border-radius: 10px;
  background: rgba(245, 244, 237, 0.035);
}

.response-metric {
  display: flex;
  min-width: 0;
  min-height: 165px;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  padding: clamp(18px, 2.4vw, 28px);
  border-left: 1px solid rgba(235, 239, 230, 0.12);
}

.response-metric:first-child {
  border-left: 0;
}

.response-metric strong {
  color: #d5ef66;
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 620;
  letter-spacing: -0.07em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.response-metric > span:not(.metric-label) {
  color: #e7eae2;
  font-size: 12px;
  line-height: 1.5;
}

.response-metric .metric-label,
.conclusion-label {
  color: #a5b0a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
  line-height: 1.5;
}

.response-metric .metric-caption,
.response-metric small {
  color: #8d9990;
  font-size: 10px;
  line-height: 1.5;
}

.response-metric-primary strong {
  color: #f5f4ed;
}

.automation-metric {
  border-left-color: rgba(242, 138, 99, 0.28);
  background: rgba(242, 138, 99, 0.06);
}

.automation-metric strong {
  color: #f28a63;
}

.audit-conclusion {
  padding: clamp(18px, 2.5vw, 26px) clamp(20px, 3vw, 32px);
  border: 1px solid rgba(242, 138, 99, 0.36);
  border-radius: 8px;
  background: rgba(242, 138, 99, 0.11);
}

.conclusion-label {
  color: #f28a63;
}

.audit-conclusion p {
  max-width: 900px;
  margin: 8px 0 0;
  color: #f5f4ed;
  font-size: clamp(15px, 1.8vw, 20px);
  font-weight: 520;
  line-height: 1.5;
}

@media (max-width: 850px) {
  .response-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .response-metric:nth-child(3) {
    border-left: 0;
  }

  .response-metric:nth-child(n + 3) {
    border-top: 1px solid rgba(235, 239, 230, 0.12);
  }
}

@media (max-width: 500px) {
  .response-metric {
    min-height: 140px;
    padding: 16px;
  }

  .response-metric strong {
    font-size: 32px;
  }

  .response-metric > span:not(.metric-label) {
    font-size: 11px;
  }

  .audit-conclusion p {
    font-size: 15px;
  }
}
</style>
