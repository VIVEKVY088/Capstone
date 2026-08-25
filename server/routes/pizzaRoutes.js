const express = require('express');
const router = express.Router();
const {
  getAllPizzas,
  getPizzaById
} = require('../controllers/pizzaController');

// GET /api/pizzas
router.get('/', getAllPizzas);

// GET /api/pizzas/:id
router.get('/:id', getPizzaById);

module.exports = router;