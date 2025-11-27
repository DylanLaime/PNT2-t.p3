
<template>
  <div id="app" class="container my-4">
    <!-- Barra de navegación -->
    <Navbar />

    <!-- Vista principal que cambia con el router -->
    <router />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'

export default {
  name: 'App',
  components: {
    Navbar
  }
}
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>