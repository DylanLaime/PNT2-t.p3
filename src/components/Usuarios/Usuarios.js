import axios from 'axios'

export default {
  name: 'Usuarios',

  data() {
    return {
      usuarios: [] // lista vacía al iniciar
    }
  },

  methods: {
    async traerUsuarios() {
      try {
        const respuesta = await axios.get('https://<tu-endpoint>.mockapi.io/usuarios') // Reemplaza <tu-endpoint> con el endpoint real
        this.usuarios = respuesta.data
      } catch (error) {
        console.error('Error al traer los usuarios:', error)
        alert('No se pudieron cargar los usuarios.')
      }
    }
  }
}