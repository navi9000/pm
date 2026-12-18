<script setup lang="ts">
import { computed, ref } from "vue"
import BlankBlock from "./blank-block.vue"

const HOURS_PER_SHIFT = 7
const AVERAGE_WORK_HOURS_PER_DAY = 48
const WORK_DAYS_PER_WEEK = 7
const FIVE_DAY_WEEK = 5
const AUGUST_AVERAGE_CONTACTS_PER_DAY = 176
const AUGUST_AVERAGE_HOT_CALLS_PER_DAY = 18
const AUGUST_CONTACTS_PER_DAY = 690
const AUGUST_HOT_CALLS_PER_DAY = 86
const MESSAGES_PER_MANAGER_PER_DAY = 118
const CALLS_PER_MANAGER_PER_DAY = 96
const CALL_MINUTES_PER_MANAGER_PER_DAY = 128
const DEFAULT_GROWTH_PERCENT = 38
const WEEKS_PER_YEAR = 52
const ANNUAL_LEAVE_WEEKS = 4
const ANNUAL_SICK_LEAVE_WEEKS = 2

const growthPercent = ref(DEFAULT_GROWTH_PERCENT)

const interactionHoursPerDay = (
  contactsPerDay: number,
  hotCallsPerDay: number,
) => {
  const regularMessagesPerDay = contactsPerDay - hotCallsPerDay
  const minutesPerMessage =
    (HOURS_PER_SHIFT * 60 - CALL_MINUTES_PER_MANAGER_PER_DAY) /
    MESSAGES_PER_MANAGER_PER_DAY
  const minutesPerHotCall =
    CALL_MINUTES_PER_MANAGER_PER_DAY / CALLS_PER_MANAGER_PER_DAY

  return (
    (regularMessagesPerDay * minutesPerMessage +
      hotCallsPerDay * minutesPerHotCall) /
    60
  )
}

const averageInteractionHours = interactionHoursPerDay(
  AUGUST_AVERAGE_CONTACTS_PER_DAY,
  AUGUST_AVERAGE_HOT_CALLS_PER_DAY,
)
const peakInteractionHours = interactionHoursPerDay(
  AUGUST_CONTACTS_PER_DAY,
  AUGUST_HOT_CALLS_PER_DAY,
)
const peakUpliftHours = Math.max(
  0,
  peakInteractionHours - averageInteractionHours,
)
const currentPeakHoursPerDay = AVERAGE_WORK_HOURS_PER_DAY + peakUpliftHours

const calculateStaffing = (
  averageHoursPerDay: number,
  peakHoursPerDay: number,
) => {
  const baseStaffExact =
    (averageHoursPerDay * WORK_DAYS_PER_WEEK) /
    (HOURS_PER_SHIFT * FIVE_DAY_WEEK)
  const peakStaffExact =
    (peakHoursPerDay * WORK_DAYS_PER_WEEK) / (HOURS_PER_SHIFT * FIVE_DAY_WEEK)
  const availableWeeks =
    WEEKS_PER_YEAR - ANNUAL_LEAVE_WEEKS - ANNUAL_SICK_LEAVE_WEEKS

  return {
    averageHoursPerDay,
    peakHoursPerDay,
    fiveDayStaff: Math.ceil(baseStaffExact),
    reserveStaff: Math.ceil((peakStaffExact * WEEKS_PER_YEAR) / availableWeeks),
  }
}

const currentStaffing = computed(() =>
  calculateStaffing(AVERAGE_WORK_HOURS_PER_DAY, currentPeakHoursPerDay),
)
const growthFactor = computed(() => 1 + growthPercent.value / 100)
const projectedHoursPerDay = computed(
  () => AVERAGE_WORK_HOURS_PER_DAY * growthFactor.value,
)
const projectedStaffing = computed(() =>
  calculateStaffing(
    projectedHoursPerDay.value,
    currentPeakHoursPerDay * growthFactor.value,
  ),
)

const baseTeamSize = ref<number | string>("")
const reserveTeamSize = ref<number | string>("")

type StaffingStatus = "deficit" | "balance" | "reserve"

const parseStaffCount = (value: number | string): number | null => {
  if (typeof value === "string" && value.trim() === "") return null
  const count = typeof value === "number" ? value : Number(value.trim())
  return Number.isInteger(count) && count >= 0 ? count : null
}

const getStatus = (
  teamSize: number | null,
  requiredStaff: number,
): StaffingStatus | null => {
  if (teamSize === null) return null
  if (teamSize >= requiredStaff * 0.9 && teamSize <= requiredStaff * 1.1)
    return "balance"
  if (teamSize < requiredStaff) return "deficit"
  return "reserve"
}

const currentBaseStatus = computed(() =>
  getStatus(
    parseStaffCount(baseTeamSize.value),
    currentStaffing.value.fiveDayStaff,
  ),
)
const projectedBaseStatus = computed(() =>
  getStatus(
    parseStaffCount(baseTeamSize.value),
    projectedStaffing.value.fiveDayStaff,
  ),
)
const currentReserveStatus = computed(() =>
  getStatus(
    parseStaffCount(reserveTeamSize.value),
    currentStaffing.value.reserveStaff,
  ),
)
const projectedReserveStatus = computed(() =>
  getStatus(
    parseStaffCount(reserveTeamSize.value),
    projectedStaffing.value.reserveStaff,
  ),
)

const formatNumber = (value: number, fractionDigits = 0) =>
  new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)

const statusLabel = (status: StaffingStatus) => {
  const labels: Record<StaffingStatus, string> = {
    deficit: "дефицит",
    balance: "баланс",
    reserve: "резерв",
  }
  return labels[status]
}

const resetProjection = () => {
  growthPercent.value = DEFAULT_GROWTH_PERCENT
}

const emit = defineEmits<{ back: [] }>()
</script>

<template>
  <BlankBlock title="Калькулятор штата" @back="emit('back')">
    <div class="staffing-content">
      <section class="settings-panel" aria-label="Параметры расчета">
        <label class="setting-control">
          <span class="section-label">РОСТ НА СЛЕДУЮЩИЙ МЕСЯЦ</span>
          <span class="input-wrap">
            <input
              v-model.number="growthPercent"
              type="number"
              min="0"
              step="1"
              aria-label="Рост нагрузки на следующий месяц, процентов"
            />
            <span>%</span>
          </span>
        </label>
        <button class="reset-button" type="button" @click="resetProjection">
          Сбросить прогноз к 38%
        </button>
      </section>

      <section class="comparison-panel" aria-label="Расчет штата">
        <div class="comparison-heading">
          <div>
            <span class="section-label"
              >РАСЧЕТ ПОТРЕБНОСТИ И ДОСТУПНОГО ШТАТА</span
            >
            <p>
              Среднее за август:
              {{ formatNumber(AVERAGE_WORK_HOURS_PER_DAY) }} ч/день · пик
              {{ formatNumber(AUGUST_CONTACTS_PER_DAY) }} контактов /
              {{ formatNumber(AUGUST_HOT_CALLS_PER_DAY) }} горячих звонков
            </p>
          </div>
          <span class="status-guide">
            <span class="status-dot deficit-dot"></span>Дефицит
            <span class="status-dot balance-dot"></span>Баланс
            <span class="status-dot reserve-dot"></span>Резерв
          </span>
        </div>

        <table class="staffing-table">
          <colgroup>
            <col class="measure-column" />
            <col class="staff-column" />
            <col class="month-column" />
            <col class="month-column" />
          </colgroup>
          <thead>
            <tr>
              <th scope="col">Показатель</th>
              <th scope="col">
                Ваш штат
                <small>человек</small>
              </th>
              <th scope="col">
                Август
                <small>текущий</small>
              </th>
              <th scope="col">
                Сентябрь
                <small>прогноз +{{ formatNumber(growthPercent) }}%</small>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                Расчетная потребность
                <small>среднее количество рабочих часов в день</small>
              </th>
              <td class="empty-staff-value">—</td>
              <td class="hours-value">
                {{ formatNumber(AVERAGE_WORK_HOURS_PER_DAY) }} ч/день
              </td>
              <td class="hours-value">
                {{ formatNumber(projectedHoursPerDay, 1) }} ч/день
              </td>
            </tr>
            <tr>
              <th scope="row">
                Базовый штат при графике 5/2
                <small
                  >расчет по средним
                  {{ formatNumber(AVERAGE_WORK_HOURS_PER_DAY) }} ч/день</small
                >
              </th>
              <td>
                <label class="staff-input-cell">
                  <span class="visually-hidden"
                    >Штат с равномерным распределением нагрузки</span
                  >
                  <input
                    v-model.number="baseTeamSize"
                    type="number"
                    min="0"
                    step="1"
                  />
                  <span>чел.</span>
                </label>
              </td>
              <td>
                <span
                  v-if="currentBaseStatus"
                  class="assessment-status"
                  :class="`status-${currentBaseStatus}`"
                  aria-live="polite"
                  >{{ statusLabel(currentBaseStatus) }}</span
                >
                <span v-else class="status-prompt">Введите штат</span>
              </td>
              <td>
                <span
                  v-if="projectedBaseStatus"
                  class="assessment-status"
                  :class="`status-${projectedBaseStatus}`"
                  aria-live="polite"
                  >{{ statusLabel(projectedBaseStatus) }}</span
                >
                <span v-else class="status-prompt">Введите штат</span>
              </td>
            </tr>
            <tr>
              <th scope="row">
                Штат с резервом на отпуска, болезни, пики
                <small>
                  пик {{ formatNumber(currentStaffing.peakHoursPerDay, 1) }} →
                  {{ formatNumber(projectedStaffing.peakHoursPerDay, 1) }}
                  ч/день · {{ ANNUAL_LEAVE_WEEKS }} недели отпуска +
                  {{ ANNUAL_SICK_LEAVE_WEEKS }} недели болезни
                </small>
              </th>
              <td>
                <label class="staff-input-cell">
                  <span class="visually-hidden"
                    >Штат с учетом отпусков, больничных и пиков</span
                  >
                  <input
                    v-model.number="reserveTeamSize"
                    type="number"
                    min="0"
                    step="1"
                  />
                  <span>чел.</span>
                </label>
              </td>
              <td>
                <span
                  v-if="currentReserveStatus"
                  class="assessment-status"
                  :class="`status-${currentReserveStatus}`"
                  aria-live="polite"
                  >{{ statusLabel(currentReserveStatus) }}</span
                >
                <span v-else class="status-prompt">Введите штат</span>
              </td>
              <td>
                <span
                  v-if="projectedReserveStatus"
                  class="assessment-status"
                  :class="`status-${projectedReserveStatus}`"
                  aria-live="polite"
                  >{{ statusLabel(projectedReserveStatus) }}</span
                >
                <span v-else class="status-prompt">Введите штат</span>
              </td>
            </tr>
          </tbody>
        </table>

        <p class="calculation-note">
          Средний рабочий объем сохраняется как
          {{ formatNumber(AVERAGE_WORK_HOURS_PER_DAY) }} ч/день. Переменная
          нагрузка при среднем потоке ({{
            formatNumber(AUGUST_AVERAGE_CONTACTS_PER_DAY)
          }}
          контактов /
          {{ formatNumber(AUGUST_AVERAGE_HOT_CALLS_PER_DAY) }} звонков) —
          {{ formatNumber(averageInteractionHours, 1) }} ч, в пик ({{
            formatNumber(AUGUST_CONTACTS_PER_DAY)
          }}
          / {{ formatNumber(AUGUST_HOT_CALLS_PER_DAY) }}) —
          {{ formatNumber(peakInteractionHours, 1) }} ч. Разница +{{
            formatNumber(peakUpliftHours, 1)
          }}
          ч добавляется к средним 48 ч/день. Горячие звонки входят в контакты;
          время на сообщение — (420 − {{ CALL_MINUTES_PER_MANAGER_PER_DAY }}) /
          {{ MESSAGES_PER_MANAGER_PER_DAY }} мин, на звонок —
          {{ CALL_MINUTES_PER_MANAGER_PER_DAY }} /
          {{ CALLS_PER_MANAGER_PER_DAY }} мин. Прогноз масштабирует средний
          объем и пик на {{ formatNumber(growthPercent) }}%. Резерв учитывает
          {{ ANNUAL_LEAVE_WEEKS }} недели отпуска и
          {{ ANNUAL_SICK_LEAVE_WEEKS }} недели болезни. «Дефицит» — меньше
          потребности строки; «баланс» — ровно потребность; «резерв» — больше.
        </p>
      </section>
    </div>
  </BlankBlock>
</template>

<style scoped>
.staffing-content {
  display: grid;
  width: 100%;
  min-height: 0;
  flex: 1;
  align-content: start;
  gap: 16px;
  margin-top: clamp(20px, 3vh, 30px);
}

.comparison-panel {
  min-width: 0;
  padding: clamp(18px, 2.5vw, 28px);
  border: 1px solid rgba(235, 239, 230, 0.12);
  border-radius: 10px;
  background: rgba(245, 244, 237, 0.035);
}

.comparison-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.section-label {
  color: #a5b0a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.comparison-heading p {
  margin: 0;
  color: #8d9990;
  font-size: 10px;
}

.settings-panel {
  display: flex;
  align-items: flex-end;
  gap: clamp(14px, 2vw, 24px);
}

.setting-control {
  display: grid;
  min-width: 0;
  gap: 8px;
}

.input-wrap {
  display: flex;
  width: 120px;
  height: 38px;
  align-items: center;
  gap: 8px;
  padding: 0 10px;
  border: 1px solid rgba(235, 239, 230, 0.2);
  border-radius: 5px;
  color: #a5b0a7;
  background: rgba(8, 15, 12, 0.2);
}

.input-wrap input,
.staff-input-cell input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: 0;
  color: #f5f4ed;
  background: transparent;
  font: inherit;
  font-variant-numeric: tabular-nums;
}

.input-wrap input:focus-visible,
.staff-input-cell input:focus-visible {
  outline: 2px solid #d5ef66;
  outline-offset: 3px;
}

.reset-button {
  min-height: 38px;
  margin-left: auto;
  padding: 0 14px;
  border: 1px solid rgba(235, 239, 230, 0.24);
  border-radius: 5px;
  color: #ecf0e8;
  background: transparent;
  font: inherit;
  font-size: 10px;
  cursor: pointer;
}

.reset-button:hover {
  border-color: #d5ef66;
  color: #d5ef66;
}

.comparison-heading {
  align-items: flex-start;
  margin-bottom: 14px;
}

.comparison-heading p {
  margin-top: 6px;
}

.status-guide {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  color: #aeb8af;
  font-size: 9px;
}

.status-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-right: -6px;
  border-radius: 50%;
}

.deficit-dot {
  background: #f28a63;
}

.balance-dot {
  background: #e8c66a;
}

.reserve-dot {
  background: #d5ef66;
}

.staffing-table {
  width: 100%;
  min-width: 0;
  table-layout: fixed;
  border-collapse: collapse;
  color: #e7eae2;
  font-size: 11px;
  text-align: left;
}

.measure-column {
  width: 34%;
}

.staff-column {
  width: 19%;
}

.month-column {
  width: 23.5%;
}

.staffing-table th,
.staffing-table td {
  padding: 10px 8px;
  border-top: 1px solid rgba(235, 239, 230, 0.12);
  vertical-align: middle;
  overflow-wrap: anywhere;
}

.staffing-table thead th {
  border-top: 0;
  color: #c9d0c8;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.4;
}

.staffing-table th small {
  display: block;
  margin-top: 5px;
  color: #8d9990;
  font-size: 9px;
  font-weight: 400;
  line-height: 1.35;
}

.staffing-table tbody th {
  color: #f5f4ed;
  font-size: 10px;
  font-weight: 600;
}

.staffing-table td {
  font-variant-numeric: tabular-nums;
  vertical-align: top;
}

.hours-value {
  color: #d5ef66;
  font-size: 16px;
  font-weight: 600;
}

.empty-staff-value {
  color: #8d9990;
}

.staff-input-cell {
  display: flex;
  min-width: 0;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  color: #8d9990;
  font-size: 9px;
  white-space: normal;
}

.staff-input-cell input {
  max-width: 56px;
  height: 32px;
  padding: 0 5px;
  border: 1px solid rgba(235, 239, 230, 0.2);
  border-radius: 4px;
  font-size: 13px;
}

.assessment-status {
  display: inline-flex;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 700;
}

.status-prompt {
  color: #8d9990;
  font-size: 9px;
}

.status-deficit {
  color: #f28a63;
  background: rgba(242, 138, 99, 0.1);
}

.status-balance {
  color: #e8c66a;
  background: rgba(232, 198, 106, 0.1);
}

.status-reserve {
  color: #d5ef66;
  background: rgba(213, 239, 102, 0.1);
}

.calculation-note {
  margin: 14px 0 0;
  color: #8d9990;
  font-size: 9px;
  line-height: 1.6;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  clip-path: inset(50%);
}

@media (max-width: 700px) {
  .staffing-content {
    flex: none;
    margin-top: 28px;
  }

  .comparison-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .settings-panel {
    flex-wrap: wrap;
  }

  .reset-button {
    margin-left: 0;
  }
}

@media (max-width: 420px) {
  .comparison-panel {
    padding: 16px 12px;
  }

  .staffing-table {
    font-size: 10px;
  }

  .staffing-table th,
  .staffing-table td {
    padding: 9px 5px;
  }

  .hours-value {
    font-size: 13px;
  }

  .staff-input-cell input {
    max-width: 42px;
  }

  .assessment-status {
    padding: 4px 6px;
    font-size: 9px;
  }

  .status-guide {
    gap: 8px 10px;
  }
}
</style>
