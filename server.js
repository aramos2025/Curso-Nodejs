// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Base de datos simulada de máquinas
const maquinas = [
  { id: 1, juego: 'Pac-Man', estado: 'Operativa' },
  { id: 2, juego: 'Street Fighter II', estado: 'En mantenimiento' }
];

// Endpoint para consultar el estado
app.get('/api/maquinas', (req, res) => {
  res.json({ success: true, data: maquinas });
});

app.listen(PORT, () => {
  console.log(`Servidor de InfinityArcade corriendo en http://localhost:${PORT}`);
});