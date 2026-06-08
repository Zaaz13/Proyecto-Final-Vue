<template>
  <div class="inscripciones-container">
    <h2 class="mb-4 text-center text-danger">
      📋 PROCESO: Inscripción de Alumnos a Proyectos
    </h2>

    <p class="text-center text-muted mb-5">
      Este proceso relaciona a los alumnos con los proyectos y define su tipo
      de participación según el catálogo oficial.
    </p>

    <ParticipacionForm
      :editar="seleccionado"
      @actualizado="obtenerInscripciones"
      @cancelar="seleccionado = null"
    />

    <hr>

    <div class="card p-4 shadow-sm">
      <h4 class="mb-3">Listado General de Participaciones</h4>

      <div
        v-if="listaInscripciones.length === 0"
        class="alert alert-info text-center"
      >
        📋 Aún no se ha registrado ninguna inscripción.
      </div>

      <div v-else class="table-responsive">
        <table class="table table-striped table-bordered table-hover">
          <thead class="table-danger">
            <tr>
              <th>Alumno</th>
              <th>Proyecto Asignado</th>
              <th>Tipo de Participación</th>
              <th>Periodo</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="item in listaInscripciones" :key="item.id">
              <td>
                <strong>{{ item.alumnoNombre }}</strong><br />
                <small class="text-muted">
                  Ctrl: {{ item.numeroControl }}
                </small>
              </td>

              <td>
                {{ item.proyectoNombre }}<br />
                <small class="text-muted">
                  Resp: {{ item.docenteNombre }}
                </small>
              </td>

              <td>
                <span class="badge bg-primary fs-6">
                  {{ item.tipoParticipacionNombre }}
                </span>
              </td>

              <td>
                {{ item.fechaInicio }}

                <span v-if="item.fechaTermino">
                  al <br />
                  {{ item.fechaTermino }}
                </span>

                <span v-else class="text-success">
                  <br />
                  <em>(Vigente)</em>
                </span>
              </td>

              <td>
                <button
                  class="btn btn-sm btn-warning me-1"
                  @click="seleccionado = item"
                >
                  ✏️
                </button>

                <button
                  class="btn btn-sm btn-danger"
                  @click="eliminar(item.id)"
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
import ParticipacionForm from '../components/ParticipacionForm.vue'

const listaInscripciones = ref([])
const seleccionado = ref(null)

const obtenerInscripciones = async () => {
  try {
    const [
      participacionesRes,
      alumnosRes,
      proyectosRes,
      docentesRes,
      tiposRes
    ] = await Promise.all([
      axios.get('http://localhost:3000/participaciones'),
      axios.get('http://localhost:3000/alumnos'),
      axios.get('http://localhost:3000/proyectos'),
      axios.get('http://localhost:3000/docentes'),
      axios.get('http://localhost:3000/tiposParticipacion')
    ])

    const participaciones = participacionesRes.data
    const alumnos = alumnosRes.data
    const proyectos = proyectosRes.data
    const docentes = docentesRes.data
    const tipos = tiposRes.data

    listaInscripciones.value = participaciones.map(p => {
      const alumno = alumnos.find(
        a => String(a.id) === String(p.alumnoId)
      )

      const proyecto = proyectos.find(
        pr => String(pr.id) === String(p.proyectoId)
      )

      const docente = docentes.find(
        d => String(d.id) === String(proyecto?.docenteId)
      )

      const tipo = tipos.find(
        t => String(t.id) === String(p.tipoParticipacionId)
      )

      return {
        ...p,

        alumnoNombre:
          alumno?.nombreCompleto || 'Alumno no encontrado',

        numeroControl:
          alumno?.numeroControl || 'N/D',

        proyectoNombre:
          proyecto?.nombre || 'Proyecto no encontrado',

        docenteNombre:
          docente?.nombreCompleto || 'Sin responsable',

        tipoParticipacionNombre:
          tipo?.nombre || 'Sin tipo'
      }
    })

    console.log(
      '✅ Inscripciones cargadas:',
      listaInscripciones.value
    )
  } catch (error) {
    console.error('❌ Error cargando inscripciones:', error)
  }
}

const eliminar = async (id) => {
  if (confirm('¿Dar de baja esta participación?')) {
    try {
      await axios.delete(
        `http://localhost:3000/participaciones/${id}`
      )

      obtenerInscripciones()
    } catch (error) {
      console.error('Error eliminando:', error)
    }
  }
}

onMounted(obtenerInscripciones)
</script>

<style scoped>
.inscripciones-container {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
</style>
