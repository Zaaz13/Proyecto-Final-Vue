<template>
  <div class="container mt-4">
    <h1 class="text-center mb-4">CITQROO - Control de Asistencia</h1>
    <h4 class="text-center text-muted mb-4">Proceso: Inscripción de Alumnos a Proyectos</h4>

    <nav class="mb-5 d-flex justify-content-center gap-2">
      <router-link to="/alumnos" class="btn btn-primary btn-lg">Gestión de Alumnos</router-link>
      <router-link to="/proyectos" class="btn btn-success btn-lg">Gestión de Proyectos</router-link>
      <router-link to="/inscripciones" class="btn btn-danger btn-lg">PROCESO DE INSCRIPCIÓN</router-link>
    </nav>

    <router-view />
  </div>
</template>

<script setup>
</script>
