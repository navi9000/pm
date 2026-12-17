<script setup lang="ts">
import { ref } from 'vue'
import {
  ApartmentOutlined,
  ArrowLeftOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
  TeamOutlined,
} from '@ant-design/icons-vue'

const showRecommendation = ref(false)
</script>

<template>
  <div class="workspace">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Поток — аналитика команды">
        <span class="brand-mark"><ApartmentOutlined /></span>
        <span class="brand-name">поток<span>/</span>команда</span>
      </a>
      <div class="topbar-label">
        <span class="live-mark"></span>
        АНАЛИТИКА ШТАТА
      </div>
    </header>

    <Transition name="scene" mode="out-in">
      <main v-if="!showRecommendation" key="analytics" class="stage">
        <section class="story-panel">
          <div class="story-kicker">
            <span>01</span>
            <span class="kicker-line"></span>
            СЕЙЧАС В ПОТОКЕ
          </div>

          <h1>
            Аналитика<br />
            <span>потока и расчет штата</span>
          </h1>
          <p class="story-description">Две проблемы, которые стоят клиентов.</p>

          <div class="issue-heading">
            <ExclamationCircleOutlined />
            <span>ПРОБЛЕМЫ ДЛЯ РЕШЕНИЯ</span>
            <span class="issue-count">02</span>
          </div>
          <div class="issue-list">
            <article class="issue-item">
              <span class="issue-indicator" aria-hidden="true"></span>
              <div class="issue-copy">
                <span class="issue-label">Первое касание</span>
                <strong>8 ч 40 мин</strong>
              </div>
              <span class="issue-ratio">СЛИШКОМ ДОЛГО</span>
            </article>
            <article class="issue-item">
              <span class="issue-indicator" aria-hidden="true"></span>
              <div class="issue-copy">
                <span class="issue-label">Теплые контакты: диалог → заказ</span>
                <strong>64% → 18%</strong>
              </div>
              <span class="issue-ratio">НИЗКАЯ КОНВЕРСИЯ</span>
            </article>
          </div>

          <a-button
            class="action-button"
            type="primary"
            size="large"
            @click="showRecommendation = true"
          >
            Показать рекомендацию
            <ArrowRightOutlined />
          </a-button>
        </section>

        <aside class="insight-panel" aria-label="Проблемы в воронке контактов">
          <div class="panel-topline">
            <span>Воронка конверсии</span>
            <a-tag class="current-tag">2 ПРОБЛЕМЫ</a-tag>
          </div>

          <div class="conversion-head">
            <span>Диалог</span>
            <span class="conversion-arrow" aria-hidden="true">→</span>
            <span>заказ</span>
          </div>

          <div class="conversion-flow">
            <div class="flow-row">
              <div class="flow-label">
                <span>Начинают диалог</span>
                <strong>64<small>%</small></strong>
              </div>
              <a-progress
                :percent="64"
                :show-info="false"
                :stroke-width="7"
                stroke-color="#d5ef66"
                trail-color="#e6e8df"
              />
            </div>
            <div class="flow-connector">
              <span></span>
              <span>−46 п.п.</span>
              <span></span>
            </div>
            <div class="flow-row">
              <div class="flow-label">
                <span>Оформляют заказ</span>
                <strong>18<small>%</small></strong>
              </div>
              <a-progress
                :percent="18"
                :show-info="false"
                :stroke-width="7"
                stroke-color="#f28a63"
                trail-color="#e6e8df"
              />
            </div>
          </div>

          <div class="response-card">
            <div class="response-icon"><ClockCircleOutlined /></div>
            <div class="response-copy">
              <span>Медиана первого касания</span>
              <strong>8 <small>ч</small> 40 <small>мин</small></strong>
            </div>
            <span class="response-note">долго</span>
          </div>

        </aside>
      </main>

      <main v-else key="recommendation" class="stage recommendation-stage">
        <section class="story-panel recommendation-story">
          <div class="story-kicker">
            <span>02</span>
            <span class="kicker-line"></span>
            РЕШЕНИЕ
          </div>

          <h1>
            Переход к<br />
            <span>собственной команде</span>
          </h1>
          <p class="story-description">
            Своя команда быстрее подхватывает обращения, сохраняет контекст и
            доводит больше диалогов до заказа.
          </p>

          <div class="recommendation-callout">
            <span class="callout-check"><CheckOutlined /></span>
            <div>
              <strong>Начните с расчета нагрузки</strong>
              <span>Состав команды — под ваш поток обращений.</span>
            </div>
          </div>

          <a-button
            class="back-button"
            size="large"
            @click="showRecommendation = false"
          >
            <ArrowLeftOutlined />
            Вернуться к аналитике
          </a-button>
        </section>

        <aside class="insight-panel plan-panel" aria-label="План перехода">
          <div class="panel-topline">
            <span>От потока к команде</span>
            <a-tag class="current-tag">3 ШАГА</a-tag>
          </div>

          <div class="plan-heading">
            <span>Не нанимать наугад.</span>
            <strong>Сначала — система.</strong>
          </div>

          <div class="plan-list">
            <div class="plan-item">
              <span class="plan-number">01</span>
              <div>
                <strong>Измерить нагрузку</strong>
                <span>Объем обращений и скорость ответа</span>
              </div>
              <span class="plan-status plan-status-done"><CheckOutlined /></span>
            </div>
            <div class="plan-item plan-item-active">
              <span class="plan-number">02</span>
              <div>
                <strong>Рассчитать штат</strong>
                <span>Люди под реальный поток, не на глаз</span>
              </div>
              <span class="plan-status">СЕЙЧАС</span>
            </div>
            <div class="plan-item">
              <span class="plan-number">03</span>
              <div>
                <strong>Запустить процессы</strong>
                <span>Единый стандарт работы с клиентом</span>
              </div>
              <span class="plan-status plan-status-later">ДАЛЬШЕ</span>
            </div>
          </div>

          <div class="plan-footer">
            <TeamOutlined />
            <span>Своя команда. Свой темп.</span>
          </div>
          <div class="panel-orbit" aria-hidden="true"></div>
        </aside>
      </main>
    </Transition>

    <footer class="page-footer">
      <span>ПОТОК / АНАЛИТИКА</span>
      <span>КОМАНДА, КОТОРАЯ УСПЕВАЕТ</span>
    </footer>
  </div>
</template>

<style scoped>
.workspace {
  --ink: #1d2724;
  --muted: #75807a;
  --paper: #f0f0e9;
  --lime: #d5ef66;

  display: flex;
  width: 100%;
  height: 100%;
  min-height: 0;
  flex-direction: column;
  gap: 14px;
  padding: 14px clamp(14px, 3vw, 40px) 9px;
}

.topbar,
.page-footer {
  display: flex;
  min-height: 38px;
  align-items: center;
  justify-content: space-between;
  padding: 0 3px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  text-decoration: none;
}

.brand-mark {
  display: grid;
  width: 30px;
  height: 30px;
  place-items: center;
  border-radius: 9px;
  color: var(--paper);
  background: var(--ink);
  font-size: 15px;
}

.brand-name {
  font-size: 13px;
  font-weight: 750;
  letter-spacing: -0.04em;
}

.brand-name span {
  padding: 0 2px;
  color: #a4ac98;
}

.topbar-label,
.page-footer {
  color: #7d867b;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.topbar-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.live-mark {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e99163;
  box-shadow: 0 0 0 3px rgba(233, 145, 99, 0.15);
}

.stage {
  position: relative;
  display: grid;
  min-height: 0;
  flex: 1;
  grid-template-columns: minmax(0, 1.15fr) minmax(370px, 0.85fr);
  overflow: hidden;
  border-radius: 19px;
  background: var(--ink);
  box-shadow: 0 24px 70px rgba(34, 43, 37, 0.13);
}

.story-panel {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(26px, 4vw, 54px);
  color: #f5f4ed;
}

.stage:not(.recommendation-stage) .story-panel {
  justify-content: center;
}

.story-kicker {
  display: flex;
  align-items: center;
  gap: 11px;
  color: #a5b0a7;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.story-kicker > span:first-child {
  color: var(--lime);
  font-size: 11px;
}

.kicker-line {
  width: 24px;
  height: 1px;
  background: #657069;
}

h1 {
  margin: clamp(22px, 4vh, 40px) 0 0;
  color: #f5f4ed;
  font-size: clamp(42px, 4.6vw, 64px);
  font-weight: 640;
  letter-spacing: -0.075em;
  line-height: 0.98;
}

h1 span {
  color: var(--lime);
}

.story-description {
  max-width: 390px;
  margin: 12px 0 0;
  color: #aeb8af;
  font-size: 12px;
  line-height: 1.65;
}

.issue-list {
  display: grid;
  width: 100%;
  gap: 7px;
  margin-top: 9px;
}

.issue-heading {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 8px;
  margin-top: clamp(24px, 4vh, 42px);
  color: #f28a63;
  font-size: 8px;
  font-weight: 750;
  letter-spacing: 0.1em;
}

.issue-count {
  margin-left: auto;
  color: #a5b0a7;
  font-variant-numeric: tabular-nums;
}

.issue-item {
  display: grid;
  min-height: 54px;
  grid-template-columns: 8px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  padding: 0 11px;
  border: 1px solid rgba(223, 231, 218, 0.13);
  border-radius: 6px;
  background: rgba(245, 244, 237, 0.035);
}

.issue-indicator {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #f28a63;
  box-shadow: 0 0 0 3px rgba(242, 138, 99, 0.12);
}

.issue-copy {
  display: grid;
  gap: 5px;
}

.issue-label {
  color: #a5b0a7;
  font-size: 10px;
}

.issue-copy strong {
  color: #f5f4ed;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.035em;
}

.issue-ratio {
  color: #f28a63;
  font-size: 7px;
  font-weight: 700;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.action-button.ant-btn {
  display: inline-flex;
  height: 46px;
  align-items: center;
  gap: 18px;
  margin-top: 15px;
  padding: 0 18px;
  border: 0;
  border-radius: 7px;
  color: var(--ink);
  background: var(--lime);
  box-shadow: none;
  font-size: 12px;
  font-weight: 700;
}

.action-button.ant-btn:hover {
  color: var(--ink);
  background: #e2f78c;
}

.insight-panel {
  position: relative;
  display: flex;
  min-width: 0;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  padding: clamp(24px, 3vw, 42px);
  color: var(--ink);
  background: var(--paper);
}

.panel-topline {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #566158;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}

.current-tag.ant-tag {
  margin: 0;
  padding: 4px 8px;
  border: 0;
  border-radius: 4px;
  color: #a34f36;
  background: #f6ddd2;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.conversion-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: clamp(24px, 4vh, 42px);
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 620;
  letter-spacing: -0.065em;
  line-height: 1.06;
}

.conversion-head span:last-child {
  color: #8d9589;
}

.conversion-head .conversion-arrow {
  color: #d06f50;
  font-size: 0.7em;
}

.conversion-flow {
  position: relative;
  z-index: 1;
  margin-top: 18px;
}

.flow-row {
  display: grid;
  gap: 9px;
}

.flow-label {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  color: #606b61;
  font-size: 10px;
}

.flow-label strong {
  color: var(--ink);
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.06em;
}

.flow-label small {
  margin-left: 1px;
  font-size: 12px;
}

.flow-row :deep(.ant-progress) {
  line-height: 1;
}

.flow-row :deep(.ant-progress-inner) {
  background: #e6e8df;
}

.flow-connector {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
  color: #d06f50;
  font-size: 9px;
  font-weight: 700;
}

.flow-connector span:first-child,
.flow-connector span:last-child {
  width: 22px;
  height: 1px;
  background: #d8d8cf;
}

.response-card {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: clamp(18px, 3vh, 30px);
  padding: 15px 0;
  border-top: 1px solid #d9ddd3;
  border-bottom: 1px solid #d9ddd3;
}

.response-icon {
  display: grid;
  width: 35px;
  height: 35px;
  flex: 0 0 35px;
  place-items: center;
  border-radius: 50%;
  color: #45533e;
  background: #e1e8d2;
  font-size: 15px;
}

.response-copy {
  display: grid;
  flex: 1;
  gap: 4px;
}

.response-copy > span {
  color: #778077;
  font-size: 9px;
}

.response-copy strong {
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.04em;
}

.response-copy small {
  color: #7c857a;
  font-size: 10px;
  font-weight: 500;
}

.response-note {
  align-self: flex-end;
  padding-bottom: 2px;
  color: #d06f50;
  font-size: 9px;
  font-weight: 700;
}

.plan-footer {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
  padding-top: 22px;
  color: #7e887d;
  font-size: 9px;
}

.plan-footer .anticon {
  color: #79875f;
  font-size: 13px;
}

.panel-orbit {
  position: absolute;
  right: -155px;
  bottom: -180px;
  width: 360px;
  height: 360px;
  border: 1px solid rgba(119, 134, 101, 0.18);
  border-radius: 50%;
}

.panel-orbit::before,
.panel-orbit::after {
  position: absolute;
  border: 1px solid rgba(119, 134, 101, 0.15);
  border-radius: 50%;
  content: "";
}

.panel-orbit::before {
  inset: 30px;
}

.panel-orbit::after {
  inset: 60px;
}

.recommendation-story h1 {
  max-width: 620px;
}

.recommendation-callout {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 13px;
  margin-top: auto;
  padding: 18px 0 5px;
}

.callout-check {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  place-items: center;
  border-radius: 50%;
  color: var(--ink);
  background: var(--lime);
  font-size: 12px;
}

.recommendation-callout > div {
  display: grid;
  gap: 5px;
}

.recommendation-callout strong {
  color: #f5f4ed;
  font-size: 12px;
}

.recommendation-callout > div span {
  color: #aeb8af;
  font-size: 10px;
}

.back-button.ant-btn {
  height: 42px;
  margin-top: 16px;
  padding: 0 14px;
  border-color: rgba(235, 239, 230, 0.3);
  border-radius: 6px;
  color: #ecf0e8;
  background: transparent;
  font-size: 11px;
}

.back-button.ant-btn:hover {
  border-color: var(--lime);
  color: var(--lime);
  background: transparent;
}

.plan-heading {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 3px;
  margin-top: clamp(32px, 7vh, 66px);
  font-size: clamp(22px, 2.7vw, 34px);
  font-weight: 620;
  letter-spacing: -0.065em;
  line-height: 1.06;
}

.plan-heading span {
  color: #8d9589;
}

.plan-list {
  position: relative;
  z-index: 1;
  display: grid;
  margin-top: 24px;
}

.plan-item {
  display: grid;
  min-height: 75px;
  grid-template-columns: 32px minmax(0, 1fr) auto;
  align-items: center;
  gap: 11px;
  border-top: 1px solid #d9ddd3;
}

.plan-number {
  color: #91998c;
  font-size: 9px;
  font-weight: 700;
}

.plan-item > div {
  display: grid;
  gap: 5px;
}

.plan-item strong {
  color: #2b352d;
  font-size: 11px;
  font-weight: 700;
}

.plan-item > div span {
  color: #788177;
  font-size: 9px;
}

.plan-status {
  color: #606a58;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.plan-status-done {
  display: grid;
  width: 20px;
  height: 20px;
  place-items: center;
  border-radius: 50%;
  color: #3d4a36;
  background: #dfe8cf;
  font-size: 9px;
}

.plan-item-active .plan-number,
.plan-item-active .plan-status {
  color: #687b35;
}

.plan-status-later {
  color: #92998e;
}

.plan-footer {
  border-top: 1px solid #d9ddd3;
}

.back-button :deep(.anticon) {
  margin-right: 8px;
}

.page-footer {
  min-height: 22px;
  color: #8c948a;
  font-size: 8px;
}

.scene-enter-active,
.scene-leave-active {
  transition:
    opacity 200ms ease,
    transform 200ms ease;
}

.scene-enter-from {
  opacity: 0;
  transform: translateY(7px);
}

.scene-leave-to {
  opacity: 0;
  transform: translateY(-7px);
}

@media (max-width: 900px) {
  .stage {
    grid-template-columns: minmax(0, 1fr) minmax(300px, 0.85fr);
  }

  .story-panel {
    padding: 34px;
  }

  .insight-panel {
    padding: 30px;
  }

  h1 {
    font-size: clamp(42px, 6vw, 58px);
  }
}

@media (max-width: 700px) {
  .workspace {
    height: auto;
    min-height: 100vh;
    min-height: 100dvh;
    gap: 10px;
  }

  .stage {
    flex: none;
    grid-template-columns: 1fr;
    overflow: visible;
  }

  .story-panel {
    min-height: 450px;
    padding: 24px 25px;
  }

  .insight-panel {
    min-height: 390px;
    padding: 24px 25px;
    border-radius: 0 0 19px 19px;
  }

  .recommendation-story {
    min-height: 450px;
  }

  .plan-panel {
    min-height: 390px;
  }

  h1 {
    margin-top: 20px;
    font-size: clamp(38px, 10.5vw, 50px);
  }

  .story-description {
    display: none;
  }

  .issue-list {
    margin-top: 7px;
  }

  .issue-item {
    min-height: 52px;
  }

  .action-button.ant-btn {
    height: 42px;
    margin-top: 14px;
  }

  .conversion-head,
  .plan-heading {
    margin-top: 26px;
    font-size: 27px;
  }

  .conversion-flow,
  .plan-list {
    margin-top: 18px;
  }

  .response-card {
    margin-top: 18px;
  }

  .plan-item {
    min-height: 64px;
  }

  .page-footer {
    padding: 8px 2px;
  }
}

@media (max-width: 420px) {
  .topbar-label {
    font-size: 8px;
  }

  .issue-copy strong {
    font-size: 15px;
  }

  .story-panel {
    min-height: 430px;
  }

  .insight-panel {
    min-height: 380px;
  }

  .plan-item {
    min-height: 70px;
  }
}

@media (max-height: 620px) and (min-width: 701px) {
  .workspace {
    gap: 7px;
    padding: 8px 14px 6px;
  }

  .topbar {
    min-height: 27px;
  }

  .page-footer {
    display: none;
  }

  .stage {
    border-radius: 13px;
  }

  .story-panel {
    padding: 14px 30px 12px;
  }

  .story-kicker {
    font-size: 8px;
  }

  h1 {
    margin-top: 14px;
    font-size: clamp(32px, 3.5vw, 42px);
    line-height: 0.96;
  }

  .story-description {
    margin-top: 9px;
    font-size: 11px;
    line-height: 1.45;
  }

  .issue-list {
    margin-top: 6px;
  }

  .issue-item {
    min-height: 46px;
    grid-template-columns: 8px minmax(0, 1fr) auto;
    gap: 8px;
  }

  .issue-copy {
    gap: 2px;
  }

  .issue-copy strong {
    font-size: 14px;
  }

  .action-button.ant-btn {
    height: 38px;
    margin-top: 11px;
  }

  .insight-panel {
    justify-content: flex-start;
    padding: 18px 25px 14px;
  }

  .conversion-head,
  .plan-heading {
    margin-top: 20px;
    font-size: 25px;
  }

  .conversion-flow,
  .plan-list {
    margin-top: 15px;
  }

  .flow-row {
    gap: 6px;
  }

  .flow-connector {
    margin: 7px 0;
  }

  .response-card {
    margin-top: 15px;
    padding: 9px 0;
  }

  .plan-footer {
    display: none;
  }

  .plan-item {
    min-height: 58px;
  }

  .recommendation-callout {
    padding-top: 12px;
  }

  .back-button.ant-btn {
    height: 36px;
    margin-top: 9px;
  }
}

@media (max-height: 460px) and (min-width: 701px) {
  .story-description {
    display: none;
  }

  .issue-list {
    padding-top: 4px;
  }

  .conversion-head,
  .plan-heading {
    margin-top: 10px;
  }

  .response-card {
    margin-top: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .scene-enter-active,
  .scene-leave-active {
    transition-duration: 0.01ms;
  }
}
</style>
