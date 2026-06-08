<template>
  <div class="card p-4 shadow-sm">
    <h4 class="mb-3 text-center">
      {{ props.proyectoEditar ? '✏️ Editar Proyecto' : '➕ Nuevo Proyecto' }}
    </h4>

    <form @submit.prevent="guardarProyecto">
      <div class="row g-3">

        <!-- Nombre del Proyecto -->
        <div class="col-md-6">
          <label class="form-label">Nombre del Proyecto *</label>
          <input 
            v-model="formulario.nombre" 
            type="text" 
            class="form-control" 
            placeholder="Ej: Sistema de Monitoreo" 
            required
          >
        </div>

        <!-- Docente Responsable -->
        <div class="col-md-6">
          <label class="form-label">Docente Responsable *</label>
          <select v-model="formulario.docenteId" class="form-select" required>
            <option value="">Seleccione Docente</option>
            <option v-for="docente in listaDocentes" :key="docente.numeroEmpleado" :value="docente.numeroEmpleado">
              {{ docente.nombreCompleto }}
            </option>
          </select>
        </div>

        <!-- Descripción -->
        <div class="col-md-12">
          <label class="form-label">Descripción *</label>
          <textarea 
            v-model="formulario.descripcion" 
            class="form-control" 
            rows="4" 
            placeholder="Detalles del proyecto..."
            required
          ></textarea>
        </div>

        <!-- Fecha Inicio -->
        <div class="col-md-4">
          <label class="form-label">Fecha de Inicio *</label>
          <input v-model="formulario.fechaInicio" type="date" class="form-control" required>
        </div>

        <!-- Fecha Término -->
        <div class="col-md-4">
          <label class="form-label">Fecha de Término <em class="text-muted">(opcional)</em></label>
          <input v-model="formulario.fechaTermino" type="date" class="form-control">
        </div>

      </div>

      <div class="mt-4 d-flex gap-2">
        <button type="submit" class="btn btn-success flex-fill" :disabled="cargando">
          {{ cargando ? 'Guardando...' : 'Guardar Proyecto' }}
        </button>
        <button type="button" class="btn btn-secondary" @click.prevent="emit('cancelar')">
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
// Definir Propiedades y Eventos
const props = defineProps({
  proyectoEditar: { type: Object, default: null }
})
const emit = defineEmits(['actualizado', 'cancelar'])

import { ref, watch, onMounted } from 'vue'
import axios from 'axios'

const formulario = ref({
  nombre: '',
  descripcion: '',
  fechaInicio: '',
  fechaTermino: null,
  docenteId: null
})
const listaDocentes = ref([])
const cargando = ref(false)

// Cargar catálogo de docentes
onMounted(async () => {
  try {
    const res = await axios.get('http://localhost:3000/docentes')
    listaDocentes.value = res.data
  } catch (error) {
    console.error('Error cargando docentes:', error)
  }
})

// Detectar modo edición
watch(() => props.proyectoEditar, (dato) => {
  if(dato) {
    formulario.value = {...dato}
  } else {
    formulario.value = { nombre: '', descripcion: '', fechaInicio: '', fechaTermino: null, docenteId: null }
  }
}, { deep: true })

// Guardar datos
const guardarProyecto = async () => {
  cargando.value = true
  try {
    if(props.proyectoEditar) {
      await axios.put(`http://localhost:3000/proyectos/${formulario.value.id}`, formulario.value)
    } else {
      await axios.post('http://localhost:3000/proyectos', formulario.value)
    }
    emit('actualizado')
  } catch (error) {
    alert('Error al guardar')
  } finally {
    cargando.value = false
  }
}
</script>
