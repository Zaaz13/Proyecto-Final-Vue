<template>
  <div class="proyectos-container">
    <h2 class="mb-4 text-center text-success">Gestión de Proyectos</h2>

    <ProyectoForm
      :proyecto-editar="proyectoSeleccionado"
      @actualizado="obtenerProyectos"
      @cancelar="proyectoSeleccionado = null"
    />

    <hr class="my-4">

    <div class="card p-4 shadow-sm">
      <h4 class="mb-3">Listado de Proyectos Registrados</h4>

      <div
        v-if="listaProyectos.length === 0"
        class="alert alert-info text-center"
      >
        📋 No hay proyectos registrados. ¡Agrega uno nuevo!
      </div>

      <div v-else class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
          <thead class="table-success">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Responsable</th>
              <th>Periodo</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="proyecto in listaProyectos" :key="proyecto.id">
              <td>{{ proyecto.id }}</td>

              <td>
                <strong>{{ proyecto.nombre }}</strong>
              </td>

              <td>
                Docente #{{ proyecto.docenteId }}
              </td>

              <td>
                {{ proyecto.fechaInicio }}

                <span v-if="proyecto.fechaTermino">
                  al <br />
                  {{ proyecto.fechaTermino }}
                </span>

                <span v-else class="text-success">
                  <br />
                  <em>(En curso)</em>
                </span>
              </td>

              <td>
                {{ proyecto.descripcion.substring(0, 40) }}...
              </td>

              <td>
                <button
                  class="btn btn-sm btn-warning me-1"
                  @click="proyectoSeleccionado = proyecto"
                >
                  ✏️
                </button>

                <button
                  class="btn btn-sm btn-danger"
                  @click="eliminarProyecto(proyecto.id)"
                  :disabled="proyectoEnUso[proyecto.id]"
                  :title="
                    proyectoEnUso[proyecto.id]
                      ? 'No se puede eliminar: tiene inscripciones asociadas'
                      : 'Eliminar proyecto'
                  "
                >
                  🗑️
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import ProyectoForm from '../components/ProyectoForm.vue'

const listaProyectos = ref([])
const proyectoSeleccionado = ref(null)
const proyectoEnUso = ref({})

const obtenerProyectos = async () => {
  try {
    const res = await axios.get('http://localhost:3000/proyectos')

    listaProyectos.value = res.data

    await verificarDependencias()

    console.log('Proyectos cargados:', res.data)
  } catch (error) {
    console.error('Error al obtener proyectos:', error)
    alert('Error al cargar datos')
  }
}

const verificarDependencias = async () => {
  try {
    const res = await axios.get('http://localhost:3000/participaciones')

    proyectoEnUso.value = {}

    res.data.forEach(p => {
      proyectoEnUso.value[p.proyectoId] = true
    })
  } catch (error) {
    console.error('Error verificando dependencias:', error)
  }
}

const eliminarProyecto = async (id) => {
  if (proyectoEnUso.value[id]) {
    alert(
      '❌ No se puede eliminar: Este proyecto tiene alumnos inscritos. Elimine primero las inscripciones.'
    )
    return
  }

  if (confirm('¿Estás seguro de eliminar este proyecto?')) {
    try {
      await axios.delete(`http://localhost:3000/proyectos/${id}`)

      obtenerProyectos()
    } catch (error) {
      console.error('Error al eliminar proyecto:', error)
      alert('No se pudo eliminar')
    }
  }
}

onMounted(obtenerProyectos)
</script>

<style scoped>
.proyectos-container {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
