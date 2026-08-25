const Ingredient = require('../models/Ingredient');

// GET /api/ingredients -> return all ingredients
const getAllIngredients = async (req, res) => {
  try {
    const ingredients = await Ingredient.find().sort({ price: 1 });
    res.status(200).json(ingredients);
  } catch (error) {
    console.error('Error fetching ingredients:', error.message);
    res.status(500).json({ message: 'Failed to load ingredients. Please try again.' });
  }
};

module.exports = {
  getAllIngredients
};