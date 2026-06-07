// Función para crear la instancia de la aplicación Vue
import { createApp } from 'vue'
// Componente raíz de toda la aplicación
import App from './App.vue'
// El enrutador 
import router from './router'

// Creamos la aplicación, le indicamos que use el enrutador y la montamos en el HTML
createApp(App)
  .use(router) // Habilitamos la navegación
  .mount('#app') // Conectamos con el div que está en el archivo index.html
