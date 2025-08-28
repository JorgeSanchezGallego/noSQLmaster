// routes/movie.routes.js
const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

// GET /movies
router.get('/', async (req, res) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (err) {
    return res.status(500).json(err);
  }
});

// GET id
router.get('/id/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const movie = await Movie.findById(id);
    if (movie) {
      return res.status(200).json(movie);
    } else {
      return res.status(404).json('No movie found by this id');
    }
  } catch (err) {
    return res.status(500).json(err);
  }
});

// GET title
router.get('/title/:title', async (req, res) => {
  const { title } = req.params;
  try {
    const movieByTitle = await Movie.find({ title });
    return res.status(200).json(movieByTitle);
  } catch (err) {
    return res.status(500).json(err);
  }
});

// GET genre
router.get('/genre/:genre', async (req, res) => {
  const { genre } = req.params;
  try {
    const movieByGenre = await Movie.find({ genre });
    return res.status(200).json(movieByGenre);
  } catch (err) {
    return res.status(500).json(err);
  }
});

// GET year   
router.get('/year/:year', async (req, res) => {
  const { year } = req.params;
  try {
    const movieByYear = await Movie.find({ year: { $gt: year } });
    return res.status(200).json(movieByYear);
  } catch (err) {
    return res.status(500).json(err);
  }
});

// POST /movies  -> Crear una nueva película
router.post('/', async (req, res) => {
  try {
    const newMovie = new Movie(req.body);   // Creamos una instancia con lo que viene en el body
    const createdMovie = await newMovie.save(); // Guardamos en la BD
    return res.status(201).json(createdMovie);  // Respondemos con la película creada
  } catch (err) {
    return res.status(500).json({ message: 'Error creating movie', error: err });
  }
});

// PUT /movies/:id  -> Actualizar una película por su ID
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Buscamos y actualizamos
    const updatedMovie = await Movie.findByIdAndUpdate(id, req.body, {
      new: true, // devuelve el objeto ya actualizado
      runValidators: true //  valida de nuevo el esquema de Mongoose
    });

    if (updatedMovie) {
      return res.status(200).json(updatedMovie);
    } else {
      return res.status(404).json({ message: 'Movie not found' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Error updating movie', error: err });
  }
});

// DELETE id  -> Eliminar una película por su ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (deletedMovie) {
      return res.status(200).json({ message: 'Movie deleted successfully', movie: deletedMovie });
    } else {
      return res.status(404).json({ message: 'Movie not found' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting movie', error: err });
  }
});


module.exports = router;

