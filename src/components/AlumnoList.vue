<template>
  <div class="card p-4 shadow-sm mt-4">
    <h4 class="mb-3">Listado de Alumnos</h4>

    <div v-if="alumnos.length === 0" class="alert alert-info text-center">
      📋 No hay alumnos registrados en el sistema.
    </div>

    <div v-else>
      <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
          <thead class="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre Completo</th>
              <th>Número de Control</th>
              <th>Semestre</th>
              <th>Carrera</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="alumno in alumnos" :key="alumno.id">
              <td>{{ alumno.id }}</td>
              <td>{{ alumno.nombreCompleto }}</td>
              <td>{{ alumno.numeroControl }}</td>
              <td>{{ alumno.semestre }}</td>

              <!-- Se muestra el ID de la carrera -->
              <td>
                Carrera #{{ alumno.carreraId }}
              </td>

              <td>
                <button
                  class="btn btn-sm btn-warning me-2"
                  @click="$emit('editar', alumno)"
                >
                  ✏️ Editar
                </button>

                <button
                  class="btn btn-sm btn-danger"
                  @click="$emit('eliminar', alumno.id)"
                  :disabled="alumnosEnUso[alumno.id]"
                  :title="
                    alumnosEnUso[alumno.id]
                      ? 'No se puede eliminar, tiene inscripciones'
                      : 'Eliminar registro'
                  "
                >
                  🗑️ Eliminar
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
defineProps({
  alumnos: {
    type: Array,
    default: () => []
  },
  alumnosEnUso: {
    type: Object,
    default: () => ({})
  }
})
</script>
