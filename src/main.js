import './assets/main.css'    // 1. Стили
import { createApp } from 'vue'  // 2. Функция создания
import App from './App.vue'   // 3. Главный компонент
import router from './router'  // 4. Маршрутизатор

createApp(App).use(router).mount('#app')   // 5. Создали приложение  6. Добавили маршруты 7. Запустили на странице