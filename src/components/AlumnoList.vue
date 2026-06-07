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
              <!-- ?. → Operador seguro: evita error si "carrera" no existe -->
              <td>{{ alumno.carrera?.nombre || 'Sin asignar' }}</td>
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

const props = defineProps({
  alumnos: {
    type: Array,
    required: true,
    // Valor por defecto por si llega vacío
    default: () => []
  }
})
</script>
