import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import colorsPlugin from './plugins/colors'

const app = createApp(App)

app.use(colorsPlugin, {
  primary: '#3490dc',
  danger: {
    light: '#ff6b6b',
    dark: '#c53030'
  },
  success: '#38a169'
})

app.mount('#app')
