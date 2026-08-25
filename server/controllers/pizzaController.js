const mongoose = require('mongoose');
const Pizza = require('../models/Pizza');

// GET /api/pizzas  -> return all pizzas
const getAllPizzas = async (req, res) => {
  try {
    const pizzas = await Pizza.find().sort({ price: 1 });
    res.status(200).json(pizzas);
  } catch (error) {
    console.error('Error fetching pizzas:', error.message);
    res.status(500).json({ message: 'Failed to load pizzas. Please try again.' });
  }
};

// GET /api/pizzas/:id -> return a single pizza
const getPizzaById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: 'Invalid pizza id.' });
  }

  try {
    const pizza = await Pizza.findById(id);
    if (!pizza) {
      return res.status(404).json({ message: 'Pizza not found.' });
    }
    res.status(200).json(pizza);
  } catch (error) {
    console.error('Error fetching pizza:', error.message);
    res.status(500).json({ message: 'Failed to load pizza. Please try again.' });
  }
};

module.exports = {
  getAllPizzas,
  getPizzaById
};