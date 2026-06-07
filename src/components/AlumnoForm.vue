<template>
  <div class="card p-4 shadow-sm">
 
    <h4 class="mb-3 text-center">
      {{ props.alumnaEditar ? '✏️ Editar Alumno' : '➕ Nuevo Alumno' }}
    </h4>

    <!-- ==============================================
         FORMULARIO:
         @submit.prevent → Evita que la página se recargue al enviar
         v-model → Bindeo bidireccional (conecta HTML <-> JS)
         ============================================== -->
    <form @submit.prevent="guardarAlumno">
      <div class="row g-3">

        <!-- CAMPO: Nombre Completo -->
        <div class="col-md-6">
          <label class="form-label">Nombre Completo *</label>
          <input 
            v-model="formulario.nombreCompleto" 
            type="text" 
            class="form-control" 
            placeholder="Ej: Juan Pérez López" 
            required
          >
        </div>

        <!-- CAMPO: Número de Control -->
        <div class="col-md-3">
          <label class="form-label">Número de Control *</label>
          <input 
            v-model="formulario.numeroControl" 
            type="text" 
            class="form-control" 
            placeholder="Ej: 20230001" 
            required
          >
        </div>

        <!-- CAMPO: Semestre -->
        <div class="col-md-2">
          <label class="form-label">Semestre *</label>
          <input 
            v-model.number="formulario.semestre" 
            type="number" 
            min="1" 
            max="12" 
            class="form-control" 
            required
          >
          <!-- .number → Convierte el valor de texto a número automáticamente -->
        </div>

        <!-- CAMPO: Carrera (Selector) -->
        <div class="col-md-4">
          <label class="form-label">Carrera *</label>
          <select v-model="formulario.carreraId" class="form-select" required>
            <option value="">Seleccione una carrera</option>

            <option 
              v-for="carrera in listaCarreras" 
              :key="carrera.clave" 
              :value="carrera.clave"
            >
              {{ carrera.nombre }}
            </option>
          </select>
        </div>

      </div>

      <div class="mt-3">
        <span v-if="camposCompletos" class="text-success">✅ Datos completos</span>
        <span v-else class="text-muted">ℹ️ Complete todos los campos obligatorios (*)</span>
      </div>

      <div class="mt-4 d-flex gap-2">
        <button 
          type="submit" 
          class="btn btn-primary flex-fill" 
          :disabled="cargando || !camposCompletos"
        >
          {{ cargando ? 'Guardando...' : 'Guardar Datos' }}
        </button>
        <button 
          type="button" 
          class="btn btn-secondary" 
          @click.prevent="emit('cancelar')"
        >
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>

const props = defineProps({
  // Recibimos el alumno a editar (si es null, es nuevo registro)
  alumnaEditar: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['actualizado', 'cancelar'])


import { ref, watch, computed, onMounted } from 'vue'
import axios from 'axios'


// Estructura del formulario 
const formulario = ref({
  nombreCompleto: '',
  numeroControl: '',
  carreraId: null,
  semestre: 1
})

// Catálogo de carreras para el selector
const listaCarreras = ref([])
// Estado para saber si estamos guardando 
const cargando = ref(false)


const camposCompletos = computed(() => {
  return (
    formulario.value.nombreCompleto.trim() !== '' &&
    formulario.value.numeroControl.trim() !== '' &&
    formulario.value.carreraId !== null &&
    formulario.value.semestre >= 1
  )
})

watch(
  () => props.alumnaEditar,
  (alumnoRecibido) => {
    if (alumnoRecibido) {
      // Modo EDICIÓN: Copiamos los datos recibidos al formulario
      formulario.value = { ...alumnoRecibido }
    } else {
      // Modo NUEVO: Limpiamos el formulario
      formulario.value = { nombreCompleto: '', numeroControl: '', carreraId: null, semestre: 1 }
    }
  },
  { deep: true } // "Deep": vigila cambios dentro del objeto
)

onMounted(async () => {
  try {
    // Cargamos el catálogo de carreras para el selector
    const res = await axios.get('http://localhost:3000/carreras')
    listaCarreras.value = res.data
  } catch (error) {
    console.error('Error cargando carreras:', error)
  }
})

const guardarAlumno = async () => {
  cargando.value = true // Activamos estado de carga
  try {
    if (props.alumnaEditar) {
      // ACTUALIZACIÓN: Método PUT → /alumnos/:id
      await axios.put(`http://localhost:3000/alumnos/${formulario.value.id}`, formulario.value)
    } else {
      // 🆕 CREACIÓN: Método POST → /alumnos
      await axios.post('http://localhost:3000/alumnos', formulario.value)
    }

    emit('actualizado')
  } catch (error) {
    console.error('Error al guardar:', error)
    alert('Ocurrió un error al guardar los datos')
  } finally {
    // Siempre desactivamos el estado de carga, haya error o no
    cargando.value = false
  }
}
</script>
