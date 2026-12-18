<script setup lang="ts">
import { computed, ref } from "vue"
import BlankBlock from "./blank-block.vue"

const isWarmSelected = ref(true)

const stages = [
  { label: "Начали диалог", warm: 64, hot: 82 },
  { label: "Оформили заказ или внесли деньги", warm: 18, hot: 61 },
  { label: "Полностью оплатили за 14 дней", warm: 7, hot: 43 },
]

const selectedType = computed(() =>
  isWarmSelected.value ? "теплых контактов" : "горящих заявок",
)
const orderCount = computed(() =>
  isWarmSelected.value ? stages[1].warm : stages[1].hot,
)
const paymentCount = computed(() =>
  isWarmSelected.value ? stages[2].warm : stages[2].hot,
)

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Воронка конверсии" @back="emit('back')">
    <div class="funnel-content">
      <section class="funnel-panel" aria-label="Этапы воронки">
        <div class="funnel-heading">
          <div>
            <span class="section-label">КОНВЕРСИЯ ПО ЭТАПАМ</span>
            <h2>Из 100 {{ selectedType }}</h2>
          </div>
          <a-button
            class="funnel-toggle"
            :aria-pressed="!isWarmSelected"
            @click="isWarmSelected = !isWarmSelected"
          >
            Показать {{ isWarmSelected ? "горящие заявки" : "теплые контакты" }}
          </a-button>
        </div>

        <table class="funnel-table">
          <thead>
            <tr>
              <th scope="col">Этап</th>
              <th scope="col" class="value-column">Количество</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="stage in stages" :key="stage.label">
              <th scope="row">{{ stage.label }}</th>
              <td class="value-column">{{ isWarmSelected ? stage.warm : stage.hot }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <aside class="conversion-panel" aria-label="Конверсия по этапам">
        <span class="section-label">РЕЗУЛЬТАТ</span>
        <div class="conversion-list">
          <article class="conversion-item">
            <div>
              <h2>Заказ или внесение денег</h2>
              <p>{{ orderCount }} из 100 {{ selectedType }}</p>
            </div>
            <strong class="conversion-value">{{ orderCount }}%</strong>
          </article>
          <article class="conversion-item">
            <div>
              <h2>Полная оплата за 14 дней</h2>
              <p>{{ paymentCount }} из 100 {{ selectedType }}</p>
            </div>
            <strong class="conversion-value">{{ paymentCount }}%</strong>
          </article>
        </div>
      </aside>
    </div>
  </BlankBlock>
</template>

<style scoped>
.funnel-content {
  display: grid;
  width: 100%;
  min-height: 0;
  flex: 1;
  grid-template-columns: minmax(0, 1.35fr) minmax(220px, 0.65fr);
  align-items: stretch;
  gap: clamp(18px, 3vw, 36px);
  margin-top: clamp(26px, 5vh, 48px);
}

.funnel-panel,
.conversion-panel {
  min-width: 0;
  padding: clamp(20px, 3vw, 32px);
  border: 1px solid rgba(235, 239, 230, 0.12);
  border-radius: 10px;
  background: rgba(245, 244, 237, 0.035);
}

.funnel-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.section-label {
  color: #a5b0a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.funnel-heading h2 {
  margin: 8px 0 0;
  color: #f5f4ed;
  font-size: clamp(19px, 2.4vw, 26px);
  font-weight: 570;
  letter-spacing: -0.045em;
}

.funnel-toggle.ant-btn {
  flex: 0 0 auto;
  min-height: 36px;
  height: auto;
  padding: 7px 12px;
  border-color: rgba(235, 239, 230, 0.25);
  border-radius: 6px;
  color: #ecf0e8;
  background: transparent;
  font-size: 10px;
  white-space: normal;
}

.funnel-toggle.ant-btn:hover {
  border-color: #d5ef66;
  color: #d5ef66;
  background: transparent;
}

.funnel-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.funnel-table th,
.funnel-table td {
  padding: 15px 8px;
  border-top: 1px solid rgba(235, 239, 230, 0.14);
}

.funnel-table thead th {
  color: #8d9990;
  font-size: 9px;
  font-weight: 600;
}

.funnel-table tbody th {
  color: #e7eae2;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.45;
}

.funnel-table td {
  color: #d5ef66;
  font-size: 18px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.funnel-table .value-column {
  width: 110px;
  text-align: right;
}

.conversion-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.conversion-list {
  display: grid;
  margin-top: 12px;
}

.conversion-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 18px 0;
  border-top: 1px solid rgba(235, 239, 230, 0.14);
}

.conversion-item h2 {
  margin: 0;
  color: #e7eae2;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

.conversion-item p {
  margin: 5px 0 0;
  color: #a5b0a7;
  font-size: 10px;
  line-height: 1.5;
}

.conversion-value {
  color: #d5ef66;
  font-size: clamp(36px, 4vw, 48px);
  font-weight: 620;
  letter-spacing: -0.075em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 700px) {
  .funnel-content {
    flex: none;
    grid-template-columns: 1fr;
    gap: 16px;
    margin-top: 32px;
  }

  .conversion-panel {
    min-height: 260px;
  }
}

@media (max-width: 480px) {
  .funnel-heading {
    flex-direction: column;
  }

  .funnel-table th,
  .funnel-table td {
    padding: 13px 5px;
  }

  .funnel-table tbody th {
    font-size: 11px;
  }

  .funnel-table .value-column {
    width: 80px;
  }
}
</style>
