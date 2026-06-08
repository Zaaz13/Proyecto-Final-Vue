import { createRouter, createWebHistory } from 'vue-router'
import AlumnosView from '../views/AlumnosView.vue'
import ProyectosView from '../views/ProyectosView.vue'
import InscripcionesView from '../views/InscripcionesView.vue'

const routes = [
  { path: '/', redirect: '/inscripciones' },
  { path: '/alumnos', component: AlumnosView },
  { path: '/proyectos', component: ProyectosView },
  { path: '/inscripciones', component: InscripcionesView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
