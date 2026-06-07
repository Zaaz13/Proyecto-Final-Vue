// Importamos las funciones necesarias de la librería Vue Router
import { createRouter, createWebHistory } from 'vue-router'

// Importamos las VISTAS (pantallas) que crearemos en los siguientes pasos
import AlumnosView from '../views/AlumnosView.vue'
import ProyectosView from '../views/ProyectosView.vue'
import InscripcionesView from '../views/InscripcionesView.vue' // <-- ESTE ES EL PROCESO PRINCIPAL

// Definimos la lista de rutas (URL → Componente)
const routes = [
  {
    path: '/',               
    redirect: '/inscripciones' 
  },
  {
    path: '/alumnos',         // URL: /alumnos
    component: AlumnosView    // Carga la pantalla de alumnos
  },
  {
    path: '/proyectos',       // URL: /proyectos
    component: ProyectosView  // Carga la pantalla de proyectos
  },
  {
    path: '/inscripciones',   // URL: /inscripciones
    component: InscripcionesView // Carga la pantalla del proceso
  }
]

// Creamos el enrutador
const router = createRouter({
  history: createWebHistory(), // Se usa el historial del navegador
  routes                       
  
export default router
