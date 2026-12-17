<script setup lang="ts">
import { ref } from 'vue'

const showRecommendation = ref(false)
</script>

<template>
  <main class="page-shell">
    <Transition name="fade" mode="out-in">
      <section v-if="!showRecommendation" key="analytics" class="hero-card">
        <div class="hero-copy">
          <div class="eyebrow">
            <span class="status-dot"></span>
            АНАЛИТИКА КОМАНДЫ
          </div>

          <h1>Аналитика потока и расчет штата</h1>
          <p class="hero-description">
            Данные о скорости обработки и качестве контактов помогают найти
            точку роста команды.
          </p>

          <div class="problems" aria-label="Текущие проблемы">
            <article class="problem-card">
              <span class="problem-label">Медиана первого касания</span>
              <strong class="problem-value">8 часов 40 минут</strong>
              <span class="problem-note">Время до ответа клиенту</span>
            </article>
            <article class="problem-card">
              <span class="problem-label">Текущий показатель</span>
              <strong class="problem-value">64% теплых контактов</strong>
              <span class="problem-note">
                сами начинают диалог, но только 18% оформляют заказ
              </span>
            </article>
          </div>

          <button
            class="primary-button"
            type="button"
            @click="showRecommendation = true"
          >
            Показать рекомендацию
            <span class="button-arrow" aria-hidden="true">→</span>
          </button>
        </div>

        <aside class="analytics-panel" aria-label="Ключевые показатели">
          <div class="panel-topline">
            <span>Воронка контактов</span>
            <span class="plan-badge">Текущая</span>
          </div>

          <div class="conversion-summary">
            <span class="summary-label">Начинают диалог</span>
            <strong>64%</strong>
          </div>
          <div class="metric-track" aria-hidden="true">
            <span class="metric-fill metric-fill-warm"></span>
          </div>
          <div class="conversion-summary conversion-summary-order">
            <span class="summary-label">Оформляют заказ</span>
            <strong>18%</strong>
          </div>
          <div class="metric-track" aria-hidden="true">
            <span class="metric-fill metric-fill-order"></span>
          </div>

          <div class="response-metric">
            <div class="response-icon" aria-hidden="true">◷</div>
            <div>
              <span class="summary-label">Медиана первого касания</span>
              <strong>8 ч 40 мин</strong>
            </div>
          </div>
        </aside>
      </section>

      <section v-else key="recommendation" class="hero-card recommendation-card">
        <div class="recommendation-copy">
          <div class="eyebrow">
            <span class="status-dot"></span>
            РЕКОМЕНДАЦИЯ ПО ШТАТУ
          </div>
          <h1>Переход к собственной команде</h1>
          <p class="hero-description">
            Выстройте стабильную обработку входящих обращений и сократите
            время ожидания клиента.
          </p>

          <div class="recommendation-note">
            <span class="recommendation-check" aria-hidden="true">✓</span>
            <div>
              <strong>Следующий шаг</strong>
              <p>
                Рассчитайте нагрузку и запланируйте состав команды под
                текущий поток обращений.
              </p>
            </div>
          </div>

          <button
            class="secondary-button"
            type="button"
            @click="showRecommendation = false"
          >
            <span class="button-arrow button-arrow-back" aria-hidden="true">←</span>
            Вернуться к аналитике
          </button>
        </div>

        <aside class="recommendation-panel" aria-label="План перехода">
          <div class="panel-topline">
            <span>План перехода</span>
            <span class="plan-badge">3 шага</span>
          </div>
          <div class="plan-steps">
            <div class="plan-step">
              <span class="step-number">01</span>
              <div>
                <strong>Оценить поток</strong>
                <span>Зафиксировать объем и пики обращений</span>
              </div>
              <span class="step-state">Готово</span>
            </div>
            <div class="plan-step">
              <span class="step-number">02</span>
              <div>
                <strong>Рассчитать штат</strong>
                <span>Учесть скорость ответа и конверсию</span>
              </div>
              <span class="step-state step-state-active">Далее</span>
            </div>
            <div class="plan-step">
              <span class="step-number">03</span>
              <div>
                <strong>Запустить команду</strong>
                <span>Настроить процессы и контроль качества</span>
              </div>
              <span class="step-state step-state-pending">В плане</span>
            </div>
          </div>
          <div class="panel-divider"></div>
          <div class="plan-footnote">
            <span class="sparkle" aria-hidden="true">✦</span>
            <span>Системный подход к работе с клиентами</span>
          </div>
        </aside>
      </section>
    </Transition>
  </main>
</template>
