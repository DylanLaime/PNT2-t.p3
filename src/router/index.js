import { createRouter, createWebHistory } from 'vue-router'

import Formulario from '../components/Formulario.vue'
import Usuarios from '../components/Usuarios.vue'

const routes = [                                //Define las rutas de la aplicacion 
    { path: '/', redirect: '/formulario' },    
    { path: '/formulario', name: 'Formulario', component: Formulario },
    { path: '/usuarios', name: 'Usuarios', component: Usuarios },
    { path: '/:pathMatch(.*)*', redirect: '/formulario' }   //Redirige rutas no definidas a /formulario
]

const router = createRouter({   // Crea una instancia del enrutador
  history: createWebHistory(),  // Usa el historial basado en la API del navegador
  routes                                  
})                        

export default router
