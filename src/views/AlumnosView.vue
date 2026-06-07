<template>
  <!-- Contenedor principal -->
  <div class="alumnos-container">
    <h2 class="mb-4">Gestión de Alumnos</h2>

    <!-- ==============================================
         COMPONENTE: Formulario de Alumnos
         - :alumna-editar → Envía el alumno seleccionado para editar (PADRE → HIJO)
         - @actualizado → Recibe aviso cuando se guarda para recargar datos (HIJO → PADRE)
         - @cancelar → Recibe aviso para limpiar selección
         ============================================== -->
    <AlumnoForm 
      :alumna-editar="alumnoSeleccionado" 
      @actualizado="obtenerAlumnos" 
      @cancelar="alumnoSeleccionado = null"
    />

    <hr class="my-4">

    <!-- ==============================================
         COMPONENTE: Lista / Tabla de Alumnos
         - :alumnos → Envía el arreglo completo de alumnos
         - @editar → Recibe el objeto alumno que se quiere modificar
         - @eliminar → Recibe el ID del alumno a borrar
         ============================================== -->
    <AlumnoList 
      :alumnos="listaAlumnos" 
      @editar="alumnoSeleccionado = $event" 
      @eliminar="eliminarAlumno"
    />
  </div>
</template>

<script setup>
// ==============================================
// IMPORTACIONES
// ==============================================
// ref → Variable reactiva (cambia en pantalla al modificar valor)
// onMounted → Función que se ejecuta apenas carga la pantalla
import { ref, onMounted } from 'vue'
// Axios → Librería para hacer peticiones HTTP a nuestra API (json-server)
import axios from 'axios'
// Importamos los componentes que crearemos abajo
import AlumnoForm from '../components/AlumnoForm.vue'
import AlumnoList from '../components/AlumnoList.vue'

// ==============================================
// VARIABLES REACTIVAS
// ==============================================
// Almacena la lista completa de alumnos que viene de la BD
const listaAlumnos = ref([])
// Almacena el alumno que se seleccionó para editar (null = modo nuevo)
const alumnoSeleccionado = ref(null)

// ==============================================
// MÉTODOS / FUNCIONES
// ==============================================

/**
 * Obtiene todos los alumnos de la API
 * Usamos _expand=carrera para traer también el nombre de la carrera y no solo el ID
 */
const obtenerAlumnos = async () => {
  try {
    // Petición GET a: http://localhost:3000/alumnos?_expand=carrera
    const respuesta = await axios.get('http://localhost:3000/alumnos', {
      params: {
        _expand: 'carrera' // Une la tabla alumnos con carreras para mostrar el nombre
      }
    })
    // Guardamos el resultado en nuestra variable reactiva
    listaAlumnos.value = respuesta.data
  } catch (error) {
    console.error('Error al obtener alumnos:', error)
    alert('No se pudieron cargar los datos')
  }
}

/**
 * Elimina un alumno por su ID
 * @param {number} id - El identificador único del alumno
 */
const eliminarAlumno = async (id) => {
  // Confirmación antes de borrar
  if (confirm('¿Estás seguro de eliminar este alumno? Esta acción no se puede deshacer.')) {
    try {
      // Petición DELETE a: http://localhost:3000/alumnos/1
      await axios.delete(`http://localhost:3000/alumnos/${id}`)
      // Volvemos a cargar la lista para que desaparezca de la pantalla
      obtenerAlumnos()
    } catch (error) {
      console.error('Error al eliminar:', error)
      alert('No se pudo eliminar el registro')
    }
  }
}

// ==============================================
// HOOK: Ejecuta código al montar el componente
// ==============================================
// Cuando la pantalla termina de cargar, automáticamente pedimos los datos
onMounted(obtenerAlumnos)
</script>

<style scoped>
.alumnos-container {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
