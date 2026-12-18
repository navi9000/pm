<script setup lang="ts">
import { computed, ref } from "vue"
import BlankBlock from "./blank-block.vue"

const months = [
  { name: "Июнь", warmContacts: 92, hotRequests: 9 },
  { name: "Июль", warmContacts: 127, hotRequests: 14 },
  { name: "Август", warmContacts: 176, hotRequests: 18 },
]

const currentMonthIndex = ref(0)
const currentMonth = computed(() => months[currentMonthIndex.value])
const previousMonth = computed(() => months[currentMonthIndex.value - 1])
const contactGrowth = computed(() =>
  previousMonth.value
    ? ((currentMonth.value.warmContacts - previousMonth.value.warmContacts) /
        previousMonth.value.warmContacts) *
      100
    : null,
)
const requestGrowth = computed(() =>
  previousMonth.value
    ? ((currentMonth.value.hotRequests - previousMonth.value.hotRequests) /
        previousMonth.value.hotRequests) *
      100
    : null,
)
const requestRatio = computed(
  () => (currentMonth.value.hotRequests / currentMonth.value.warmContacts) * 100,
)

const formatPercent = (value: number | null) =>
  value === null
    ? "—"
    : `${new Intl.NumberFormat("ru-RU", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }).format(value)}%`

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Динамика потока" @back="emit('back')">
    <div class="flow-content">
      <section class="month-panel" aria-label="Данные за месяц">
        <div class="month-heading">
          <div>
            <span class="section-label">ПЕРИОД</span>
            <h2 aria-live="polite">{{ currentMonth.name }}</h2>
          </div>
          <span class="month-count">
            {{ String(currentMonthIndex + 1).padStart(2, "0") }} /
            {{ String(months.length).padStart(2, "0") }}
          </span>
        </div>

        <div class="month-values">
          <article class="month-value">
            <span>Новые теплые контакты</span>
            <strong>{{ currentMonth.warmContacts }}</strong>
            <small>в день</small>
          </article>
          <article class="month-value">
            <span>Горячие заявки</span>
            <strong>{{ currentMonth.hotRequests }}</strong>
            <small>в день</small>
          </article>
        </div>

        <div class="slider-control">
          <label class="section-label" for="month-slider">ВЫБЕРИТЕ МЕСЯЦ</label>
          <input
            id="month-slider"
            v-model.number="currentMonthIndex"
            class="month-slider"
            type="range"
            min="0"
            :max="months.length - 1"
            step="1"
            :aria-valuetext="currentMonth.name"
            :style="{
              '--slider-progress': `${(currentMonthIndex / (months.length - 1)) * 100}%`,
            }"
          />
          <div class="slider-ends" aria-hidden="true">
            <span>Начало периода</span>
            <span>Текущий месяц</span>
          </div>
        </div>
      </section>

      <section class="metrics-panel" aria-label="Показатели за месяц">
        <span class="section-label">РАСЧЕТ ЗА {{ currentMonth.name.toLocaleUpperCase("ru-RU") }}</span>
        <div class="metric-list">
          <article class="metric-item">
            <div>
              <h3>Рост контактов к предыдущему месяцу</h3>
              <p>{{ previousMonth ? "к предыдущему месяцу" : "Нет данных за предыдущий месяц" }}</p>
            </div>
            <strong>{{ formatPercent(contactGrowth) }}</strong>
          </article>
          <article class="metric-item">
            <div>
              <h3>Рост горячих заявок к предыдущему месяцу</h3>
              <p>{{ previousMonth ? "к предыдущему месяцу" : "Нет данных за предыдущий месяц" }}</p>
            </div>
            <strong>{{ formatPercent(requestGrowth) }}</strong>
          </article>
          <article class="metric-item">
            <div>
              <h3>Соотношение горячих заявок к теплым контактам</h3>
              <p>Доля горячих заявок в текущем месяце</p>
            </div>
            <strong>{{ formatPercent(requestRatio) }}</strong>
          </article>
        </div>

        <aside class="bottleneck-callout" aria-label="Узкое место потока">
          <span class="bottleneck-icon" aria-hidden="true">!</span>
          <div>
            <span class="bottleneck-label">УЗКОЕ МЕСТО</span>
            <p><strong>64%</strong> контактов приходят с 18:30 до 22:30</p>
          </div>
        </aside>
      </section>
    </div>
  </BlankBlock>
</template>

<style scoped>
.flow-content {
  display: grid;
  width: 100%;
  min-height: 0;
  flex: 1;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: clamp(18px, 3vw, 36px);
  margin-top: clamp(26px, 5vh, 48px);
}

.month-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid rgba(235, 239, 230, 0.12);
  border-radius: 10px;
  background: rgba(245, 244, 237, 0.035);
}

.month-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.section-label {
  color: #a5b0a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.month-heading h2 {
  margin: 10px 0 0;
  color: #f5f4ed;
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 620;
  letter-spacing: -0.07em;
  line-height: 1;
}

.month-count {
  padding: 6px 8px;
  border-radius: 4px;
  color: #d5ef66;
  background: rgba(213, 239, 102, 0.1);
  font-size: 9px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.month-values {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: auto 0;
  padding: 30px 0;
}

.month-value {
  display: grid;
  align-content: start;
  gap: 8px;
}

.month-value span {
  color: #aeb8af;
  font-size: 10px;
  line-height: 1.5;
}

.month-value strong {
  color: #f5f4ed;
  font-size: clamp(30px, 4vw, 42px);
  font-weight: 600;
  letter-spacing: -0.06em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.month-value small {
  color: #8d9990;
  font-size: 9px;
}

.slider-control {
  display: grid;
  gap: 10px;
}

.month-slider {
  width: 100%;
  height: 4px;
  margin: 7px 0;
  appearance: none;
  border-radius: 3px;
  background: linear-gradient(
    to right,
    #d5ef66 var(--slider-progress),
    rgba(235, 239, 230, 0.2) var(--slider-progress)
  );
  cursor: pointer;
}

.month-slider::-webkit-slider-thumb {
  width: 14px;
  height: 14px;
  appearance: none;
  border: 3px solid #1d2724;
  border-radius: 50%;
  background: #d5ef66;
  box-shadow: 0 0 0 1px #d5ef66;
}

.month-slider::-moz-range-thumb {
  width: 9px;
  height: 9px;
  border: 3px solid #1d2724;
  border-radius: 50%;
  background: #d5ef66;
  box-shadow: 0 0 0 1px #d5ef66;
}

.month-slider:focus-visible {
  outline: 2px solid #d5ef66;
  outline-offset: 6px;
}

.slider-ends {
  display: flex;
  justify-content: space-between;
  color: #8d9990;
  font-size: 9px;
}

.metrics-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: center;
  padding: 4px 0;
}

.metric-list {
  display: grid;
  margin-top: 12px;
}

.metric-item {
  display: grid;
  min-height: 88px;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  border-top: 1px solid rgba(235, 239, 230, 0.14);
}

.metric-item:last-child {
  border-bottom: 1px solid rgba(235, 239, 230, 0.14);
}

.metric-item h3 {
  margin: 0;
  color: #e7eae2;
  font-size: 12px;
  font-weight: 550;
  line-height: 1.45;
}

.metric-item p {
  margin: 5px 0 0;
  color: #8d9990;
  font-size: 9px;
  line-height: 1.4;
}

.metric-item > strong {
  color: #d5ef66;
  font-size: clamp(20px, 2.5vw, 28px);
  font-weight: 600;
  letter-spacing: -0.05em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.bottleneck-callout {
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 11px 14px;
  border: 1px solid rgba(242, 138, 99, 0.36);
  border-radius: 8px;
  background: rgba(242, 138, 99, 0.11);
}

.bottleneck-icon {
  display: grid;
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  place-items: center;
  border-radius: 50%;
  color: #1d2724;
  background: #f28a63;
  font-size: 17px;
  font-weight: 800;
}

.bottleneck-label {
  color: #f28a63;
  font-size: 8px;
  font-weight: 750;
  letter-spacing: 0.13em;
}

.bottleneck-callout p {
  margin: 4px 0 0;
  color: #f5f4ed;
  font-size: 12px;
  line-height: 1.4;
}

.bottleneck-callout strong {
  color: #f28a63;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.04em;
}

@media (max-width: 700px) {
  .flow-content {
    flex: none;
    grid-template-columns: 1fr;
    gap: 24px;
    margin-top: 32px;
  }

  .month-panel {
    min-height: 320px;
  }

  .metrics-panel {
    padding-bottom: 4px;
  }
}

@media (max-width: 420px) {
  .month-values {
    gap: 8px;
  }

  .month-value span {
    font-size: 9px;
  }

  .metric-item {
    min-height: 82px;
    gap: 10px;
  }

  .metric-item h3 {
    font-size: 11px;
  }
}
</style>
