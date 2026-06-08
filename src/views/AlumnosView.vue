<template>
  <div class="alumnos-container">
    <h2 class="mb-4 text-center text-primary">Gestión de Alumnos</h2>

    <AlumnoForm 
      :alumna-editar="alumnoSeleccionado" 
      @actualizado="obtenerAlumnos" 
      @cancelar="alumnoSeleccionado = null"
    />

    <hr class="my-4">

    <AlumnoList 
      :alumnos="listaAlumnos" 
      :alumnos-en-uso="alumnosEnUso"
      @editar="alumnoSeleccionado = $event" 
      @eliminar="eliminarAlumno"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import AlumnoForm from '../components/AlumnoForm.vue'
import AlumnoList from '../components/AlumnoList.vue'

const listaAlumnos = ref([])
const alumnoSeleccionado = ref(null)
const alumnosEnUso = ref({})

const obtenerAlumnos = async () => {
  try {
    const respuesta = await axios.get('http://localhost:3000/alumnos')

    listaAlumnos.value = respuesta.data

    await verificarInscripciones()

    console.log('Alumnos cargados:', respuesta.data)
  } catch (error) {
    console.error('Error al obtener alumnos:', error)
    alert('No se pudieron cargar los datos')
  }
}

const verificarInscripciones = async () => {
  try {
    const res = await axios.get('http://localhost:3000/participaciones')

    alumnosEnUso.value = {}

    res.data.forEach(insc => {
      alumnosEnUso.value[insc.alumnoId] = true
    })
  } catch (error) {
    console.error('Error verificando dependencias:', error)
  }
}

const eliminarAlumno = async (id) => {
  if (alumnosEnUso.value[id]) {
    alert(
      '❌ No se puede eliminar: Este alumno ya está asignado a un proyecto. Elimine primero la inscripción.'
    )
    return
  }

  if (
    confirm(
      '¿Estás seguro de eliminar este alumno? Esta acción no se puede deshacer.'
    )
  ) {
    try {
      await axios.delete(`http://localhost:3000/alumnos/${id}`)

      obtenerAlumnos()
    } catch (error) {
      console.error('Error al eliminar:', error)
      alert('No se pudo eliminar el registro')
    }
  }
}

onMounted(obtenerAlumnos)
</script>

<style scoped>
.alumnos-container {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
