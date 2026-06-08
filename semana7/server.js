const express = require('express');
const app = express();
const PORT = 3000;

let reportes = [
  { id: 1, tipo: "Bache", descripcion: "Hueco grande en la calle 5", ubicacion: "Centro" },
  { id: 2, tipo: "Alumbrado", descripcion: "Lámpara dañada", ubicacion: "Norte" }
];

// 1. Middleware va aquí arriba, antes de las rutas
app.use(express.json());

// 2. Ruta GET
app.get('/reportes', (req, res) => {
  res.json(reportes);
});

// 3. Ruta POST 
app.post('/reportes', (req, res) => {
  const nuevoReporte = req.body;
  nuevoReporte.id = reportes.length + 1;
  reportes.push(nuevoReporte);
  res.status(201).json(nuevoReporte);
}); // <- aquí cierra, sin => { extra

// 4. Iniciar servidor va al final de todo
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});