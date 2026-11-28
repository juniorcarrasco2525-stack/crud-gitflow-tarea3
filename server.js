const express = require('express');
const app = express();
app.use(express.json());

let items = [];
let nextId = 1;

app.post('/items', (req, res) => {
  const item = { id: nextId++, ...req.body };
  items.push(item);
  res.status(201).json(item);
});

//RUTAS 
app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));