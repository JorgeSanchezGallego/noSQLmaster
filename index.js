const express = require('express');
const { connect } = require('./utils/db');
const movieRoutes = require('./routes/movie.routes');
const cinemaRoutes = require('./routes/cinema.routes');

connect();

const PORT = 3000;
const server = express();

// Middleware para leer JSON en body (POST y PUT)
server.use(express.json());

server.get('/', (req, res) => {
  res.send('Bienvenido a la API de Movies y Cinemas 🚀');
});


// Rutas
server.use('/movies', movieRoutes);
server.use('/cinemas', cinemaRoutes);

server.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
