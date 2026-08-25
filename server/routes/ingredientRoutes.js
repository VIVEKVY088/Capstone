const express = require('express');
const router = express.Router();
const { getAllIngredients } = require('../controllers/ingredientController');

// GET /api/ingredients
router.get('/', getAllIngredients);

module.exports = router;