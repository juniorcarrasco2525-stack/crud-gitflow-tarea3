const express = require('express');
const app = express();
app.use(express.json());

let items = [];
let nextId = 1;

//RUTAS 
app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));