import { createApp } from 'vue'
import { Button, Progress, Tag } from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import './style.css'
import App from './App.vue'

createApp(App)
  .component('AButton', Button)
  .component('AProgress', Progress)
  .component('ATag', Tag)
  .mount('#app')
