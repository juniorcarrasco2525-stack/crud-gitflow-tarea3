const express = require('express');
const app = express();
app.use(express.json());

let items = [];
let nextId = 1;

app.post('/items', (req, res) => {
    if (!req.body.name) {
    return res.status(400).json({ error: 'El campo name es obligatorio' });
  }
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

app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const exists = items.some(i => i.id === id);
  if (!exists) return res.status(404).json({ error: 'Item no encontrado' });
  items = items.filter(i => i.id !== id);
  res.status(204).send();
});

//RUTAS 
app.listen(3000, () => console.log('Servidor corriendo en puerto 3000'));