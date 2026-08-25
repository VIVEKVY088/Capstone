import axios from 'axios';

// Backend URL from the .env file (fallback for safety)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Configure a single axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000
});

// Fetch all pizzas from MongoDB
export const fetchPizzas = async () => {
  const response = await apiClient.get('/pizzas');
  return response.data;
};

// Fetch all ingredients from MongoDB
export const fetchIngredients = async () => {
  const response = await apiClient.get('/ingredients');
  return response.data;
};