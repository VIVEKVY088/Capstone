const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  image: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    enum: ['Veg', 'Non-Veg'],
    default: 'Veg'
  },
  ingredients: {
    type: [String],
    default: []
  },
  toppings: {
    type: [String],
    default: []
  }
});

module.exports = mongoose.model('Pizza', pizzaSchema);