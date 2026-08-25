require('dotenv').config();
const mongoose = require('mongoose');
const Pizza = require('../models/Pizza');
const Ingredient = require('../models/Ingredient');
const { pizzas, ingredients } = require('./seedData');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pizzeria';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('MongoDB connected.');

    await Pizza.deleteMany({});
    await Ingredient.deleteMany({});

    const savedPizzas = await Pizza.insertMany(pizzas);
    const savedIngredients = await Ingredient.insertMany(ingredients);

    console.log(`Seeded ${savedPizzas.length} pizzas.`);
    console.log(`Seeded ${savedIngredients.length} ingredients.`);
    console.log('Done!');

    await mongoose.disconnect();
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();