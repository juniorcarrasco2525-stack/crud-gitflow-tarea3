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

app.get('/items', (req, res) => res.json(items));

app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item no encontrado' });
  res.json(item);
});

app.put('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item no encontrado' });
  Object.assign(item, req.body);
  res.json(item);
});

//RUTAS 
app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));