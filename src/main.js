import './assets/main.css'    //Importa el archivo de estilos main.css
import 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'  //Importa los estilos de bootstrap


import { createApp } from 'vue'
import App from './App.vue'     //App.vue es el componente principal de vue
import router from './router'    //Importa el enrutador definido en router/index.js

const app = createApp(App)  //Crea una instancia de la aplicacion de vue
app.use(router)            //Usa el enrutador en la aplicacion
app.mount('#app')         //Monta la aplicacion en el elemento con id "app" del index.html


