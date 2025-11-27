/* eslint-disable vue/multi-word-component-names */

<template>
  <nav class="navbar navbar-expand-md navbar-dark bg-dark mb-3">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">Inicio</router-link>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav">

          <li class="nav-item">
            <router-link class="nav-link" to="/formulario">Formulario</router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/usuarios">Usuarios</router-link>
          </li>
          
        </ul>
      </div>
    </div>
  </nav>
</template>