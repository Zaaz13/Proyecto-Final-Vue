<template>
  <div class="card p-4 shadow-sm border-danger mb-4">
    <h3 class="text-center text-danger mb-4">
      {{ props.editar ? '✏️ Modificar Inscripción' : '➕ Nueva Inscripción de Alumno' }}
    </h3>

    <form @submit.prevent="guardarInscripcion">
      <div class="row g-4">

        <!--  SELECCIONAR ALUMNO -->
        <div class="col-md-4">
          <label class="form-label fw-bold">Alumno *</label>
          <select v-model="formulario.alumnoId" class="form-select form-select-lg" required>
            <option value="">-- Seleccione Alumno --</option>
            <option 
              v-for="alumno in listaAlumnos" 
              :key="alumno.id" 
              :value="alumno.id"
            >
              {{ alumno.nombreCompleto }} ({{ alumno.numeroControl }})
            </option>
          </select>
        </div>

        <!--  SELECCIONAR PROYECTO -->
        <div class="col-md-4">
          <label class="form-label fw-bold">Proyecto *</label>
          <select v-model="formulario.proyectoId" class="form-select form-select-lg" required>
            <option value="">-- Seleccione Proyecto --</option>
            <option 
              v-for="proyecto in listaProyectos" 
              :key="proyecto.id" 
              :value="proyecto.id"
            >
              {{ proyecto.nombre }}
            </option>
          </select>
        </div>

        <!--  SELECCIONAR TIPO DE PARTICIPACIÓN -->
        <div class="col-md-4">
          <label class="form-label fw-bold">Tipo de Participación *</label>
          <select v-model="formulario.tipoParticipacionId" class="form-select form-select-lg" required>
            <option value="">-- Seleccione Tipo --</option>
            <option 
              v-for="tipo in listaTipos" 
              :key="tipo.id" 
              :value="tipo.id"
            >
              {{ tipo.nombre }}
            </option>
          </select>
        </div>

        <!-- FECHAS  -->
        <div class="col-md-6">
          <label class="form-label fw-bold">Fecha de Inicio *</label>
          <input v-model="formulario.fechaInicio" type="date" class="form-control form-control-lg" required>
        </div>

        <div class="col-md-6">
          <label class="form-label fw-bold">Fecha de Término <em class="text-muted">(opcional)</em></label>
          <input v-model="formulario.fechaTermino" type="date" class="form-control form-control-lg">
        </div>

      </div>

      <!-- MENSAJE DE ESTADO -->
      <div class="mt-4">
        <span v-if="datosCompletos" class="text-success">✅ Todos los datos están completos</span>
        <span v-else class="text-danger">⚠️ Complete los campos obligatorios (*)</span>
      </div>

      <!--  BOTONES -->
      <div class="mt-4 d-flex gap-2">
        <button type="submit" class="btn btn-danger btn-lg flex-fill" :disabled="cargando || !datosCompletos">
          {{ cargando ? 'Procesando...' : 'Registrar Inscripción' }}
        </button>
        <button type="button" class="btn btn-secondary btn-lg" @click.prevent="emit('cancelar')">
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>

// COMUNICACIÓN ENTRE COMPONENTES

const props = defineProps({
  editar: {
    type: Object,
    default: null
  }
})
const emit = defineEmits(['actualizado', 'cancelar'])


// IMPORTACIONES Y VARIABLES

import { ref, watch, computed, onMounted } from 'vue'
import axios from 'axios'

const formulario = ref({
  alumnoId: null,
  proyectoId: null,
  tipoParticipacionId: null,
  fechaInicio: '',
  fechaTermino: null
})

// Catálogos que llenan las listas desplegables
const listaAlumnos = ref([])
const listaProyectos = ref([])
const listaTipos = ref([])
const cargando = ref(false)


// COMPUTED: Validación de campos

const datosCompletos = computed(() => {
  return (
    formulario.value.alumnoId !== null &&
    formulario.value.proyectoId !== null &&
    formulario.value.tipoParticipacionId !== null &&
    formulario.value.fechaInicio !== ''
  )
})


watch(() => props.editar, (datoRecibido) => {
  if(datoRecibido) {
    // Copiamos los datos para modificar
    formulario.value = {...datoRecibido}
  } else {
    // Limpiamos para nuevo registro
    formulario.value = { alumnoId: null, proyectoId: null, tipoParticipacionId: null, fechaInicio: '', fechaTermino: null }
  }
}, { deep: true })

//  CARGAR DATOS AL INICIAR

onMounted(async () => {
  try {
    // Cargamos todos los catálogos necesarios desde tu API
    const [alumnosRes, proyectosRes, tiposRes] = await Promise.all([
      axios.get('http://localhost:3000/alumnos'),
      axios.get('http://localhost:3000/proyectos'),
      axios.get('http://localhost:3000/tiposParticipacion') 
    ])
    
    listaAlumnos.value = alumnosRes.data
    listaProyectos.value = proyectosRes.data
    listaTipos.value = tiposRes.data

  } catch (error) {
    console.error('Error cargando catálogos:', error)
    alert('Error al cargar los datos maestros')
  }
})


// MÉTODO GUARDAR (CREATE / UPDATE)

const guardarInscripcion = async () => {
  cargando.value = true
  try {
    if(props.editar) {
      // ACTUALIZAR: Modifica relación existente
      await axios.put(`http://localhost:3000/participaciones/${formulario.value.id}`, formulario.value)
    } else {
      // CREAR: Nueva relación Alumno ↔ Proyecto
      await axios.post('http://localhost:3000/participaciones', formulario.value)
    }
    emit('actualizado')
  } catch (error) {
    console.error('Error al guardar:', error)
    alert('Ocurrió un error al registrar la inscripción')
  } finally {
    cargando.value = false
  }
}
</script>
