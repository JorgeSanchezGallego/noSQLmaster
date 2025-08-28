const express = require('express');
const Cinema = require('../models/Cinema');

const router = express.Router();

// GET all cinemas
router.get('/', async (req, res) => {
  try {
    const cinemas = await Cinema.find();
    res.status(200).json(cinemas);
  } catch (err) {
    res.status(500).json({ message: 'Error getting cinemas', error: err });
  }
});

// GET cinema by ID
router.get('/:id', async (req, res) => {
  try {
    const cinema = await Cinema.findById(req.params.id);
    if (cinema) res.status(200).json(cinema);
    else res.status(404).json({ message: 'Cinema not found' });
  } catch (err) {
    res.status(500).json({ message: 'Error getting cinema', error: err });
  }
});

// POST create cinema
router.post('/', async (req, res) => {
  try {
    const newCinema = new Cinema(req.body);
    const createdCinema = await newCinema.save();
    res.status(201).json(createdCinema);
  } catch (err) {
    res.status(500).json({ message: 'Error creating cinema', error: err });
  }
});

// PUT update cinema
router.put('/:id', async (req, res) => {
  try {
    const updatedCinema = await Cinema.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (updatedCinema) res.status(200).json(updatedCinema);
    else res.status(404).json({ message: 'Cinema not found' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating cinema', error: err });
  }
});

// DELETE cinema
router.delete('/:id', async (req, res) => {
  try {
    const deletedCinema = await Cinema.findByIdAndDelete(req.params.id);
    if (deletedCinema) res.status(200).json({ message: 'Cinema deleted', cinema: deletedCinema });
    else res.status(404).json({ message: 'Cinema not found' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting cinema', error: err });
  }
});

module.exports = router;
