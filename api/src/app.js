const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tareas = [];
let nextId = 1;

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/tareas', (req, res) => res.json(tareas));

app.post('/api/tareas', (req, res) => {
  const { titulo } = req.body;
  if (!titulo || typeof titulo !== 'string') {
    return res.status(400).json({ error: 'El titulo es obligatorio' });
  }
  const tarea = { id: nextId++, titulo };
  tareas.push(tarea);
  res.status(201).json(tarea);
});

app.delete('/api/tareas/:id', (req, res) => {
  const id = Number(req.params.id);
  const antes = tareas.length;
  tareas = tareas.filter((t) => t.id !== id);
  if (tareas.length === antes) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.status(204).send();
});

module.exports = app;
