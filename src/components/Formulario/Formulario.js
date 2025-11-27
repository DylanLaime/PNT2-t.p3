export default {
  name: 'Formulario',

  data() {
    return {
      formData: {
        nombre: "",
        edad: null,
        email: ""
      },

      formDirty: {
        nombre: false,
        edad: false,
        email: false
      },

      usuariosIngresados: []
    };
  },

  computed: {
    errorNombre() {
      if (!this.formDirty.nombre) return { mostrar: false };
      if (!this.formData.nombre) return { mostrar: true, mensaje: "El nombre es requerido." };
      if (this.formData.nombre.length < 5 || this.formData.nombre.length > 15)
        return { mostrar: true, mensaje: "Debe tener entre 5 y 15 caracteres." };
      return { mostrar: false };
    },

    errorEdad() {
      if (!this.formDirty.edad) return { mostrar: false };
      if (!this.formData.edad) return { mostrar: true, mensaje: "La edad es requerida." };
      if (this.formData.edad < 18 || this.formData.edad > 120)
        return { mostrar: true, mensaje: "Debe estar entre 18 y 120 años." };
      return { mostrar: false };
    },

    errorEmail() {
      if (!this.formDirty.email) return { mostrar: false };

      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!this.formData.email) return { mostrar: true, mensaje: "El email es requerido." };
      if (!regex.test(this.formData.email))
        return { mostrar: true, mensaje: "Formato de email inválido." };

      return { mostrar: false };
    }
  },

  methods: {
    estadoBotonDeshabilitado() {
      return (
        this.errorNombre.mostrar ||
        this.errorEdad.mostrar ||
        this.errorEmail.mostrar
      );
    },

    enviar() {
      this.formDirty.nombre = true;
      this.formDirty.edad = true;
      this.formDirty.email = true;

      if (this.estadoBotonDeshabilitado()) return;

      this.usuariosIngresados.push({ ...this.formData });

      this.formData.nombre = "";
      this.formData.edad = null;
      this.formData.email = "";
    }
  }
};