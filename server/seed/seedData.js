// Seed data for pizzas and ingredients.
// Images are stable public internet URLs.

const pizzas = [
  {
    name: 'Paneer Tikka',
    description:
      'Soft paneer tikka cubes tossed in smoky tandoori masala with onion, capsicum and a mint drizzle.',
    price: 290,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700&q=70',
    type: 'Veg',
    ingredients: ['Paneer', 'Tomato', 'Capsicum', 'Fried Onion'],
    toppings: ['Mozzarella Cheese', 'Mint Mayo', 'Oregano']
  },
  {
    name: 'Chicken Italiano',
    description:
      'Juicy grilled chicken chunks with smoky barbecue sauce, red paprika and sweet corn.',
    price: 350,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=70',
    type: 'Non-Veg',
    ingredients: ['Chicken', 'Red Paprika', 'Sweet Corn', 'Fried Onion'],
    toppings: ['Barbecue Sauce', 'Cheese', 'Parsley']
  },
  {
    name: 'Veggie Supreme',
    description:
      'A garden of capsicum, tomato, mushroom, jalapeno and black olives over a cheesy base.',
    price: 310,
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=70',
    type: 'Veg',
    ingredients: ['Capsicum', 'Mushroom', 'Tomato', 'Black Olive', 'Jalapeno'],
    toppings: ['Cheese', 'Herbs', 'Onion Ring']
  },
  {
    name: 'Tripple Chicken Feast',
    description:
      'Three kinds of chicken – tikka, barbeque and pepper chicken – on one loaded feast pizza.',
    price: 400,
    image:
      'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=600&q=70',
    type: 'Non-Veg',
    ingredients: ['Chicken', 'Tomato', 'Jalapeno', 'Green Olive'],
    toppings: ['Mozzarella', 'Smoked Sauce', 'Chilli Flakes']
  },
  {
    name: 'Ultimate Chicken',
    description:
      'The finest treat with double chicken, paneer, mushroom and loaded extra cheese for meat lovers.',
    price: 625,
    image:
      'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=70',
    type: 'Non-Veg',
    ingredients: ['Chicken', 'Mushroom', 'Black Olive', 'Capsicum'],
    toppings: ['Extra Cheese', 'Parmesan', 'Oregano']
  }
];

const ingredients = [
  {
    name: 'Pepperoni',
    price: 110,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Pepperoni_Pizza_%2829204589095%29.jpg/330px-Pepperoni_Pizza_%2829204589095%29.jpg'
  },
  {
    name: 'Mushroom',
    price: 35,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/ChampignonMushroom.jpg/330px-ChampignonMushroom.jpg'
  },
  {
    name: 'Black beans',
    price: 45,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/2015_1012_Preserved_black_beans_douchi_close-up.jpg/500px-2015_1012_Preserved_black_beans_douchi_close-up.jpg'
  },
  {
    name: 'Black olive',
    price: 45,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Aceituna_Kalamata.jpg/500px-Aceituna_Kalamata.jpg'
  },
  {
    name: 'Green olive',
    price: 50,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Olivesfromjordan.jpg/330px-Olivesfromjordan.jpg'
  },
  {
    name: 'Jalapeno',
    price: 45,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Immature_jalapeno_capsicum_annuum_var_annuum.jpeg/330px-Immature_jalapeno_capsicum_annuum_var_annuum.jpeg'
  },
  {
    name: 'Chicken',
    price: 60,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Chicken_tikka_Biriyani.jpg/330px-Chicken_tikka_Biriyani.jpg'
  },
  {
    name: 'Tomato',
    price: 20,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Tomato_je.jpg/330px-Tomato_je.jpg'
  },
  {
    name: 'Red paprika',
    price: 30,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Red_capsicum_and_cross_section.jpg/330px-Red_capsicum_and_cross_section.jpg'
  },
  {
    name: 'Paneer',
    price: 45,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Panir_Paneer_Indian_cheese_fresh.jpg/330px-Panir_Paneer_Indian_cheese_fresh.jpg'
  },
  {
    name: 'Fried Onion',
    price: 18,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Beer_Battered_Onion_Rings_-_RV90_-_20241107-133409.jpg/500px-Beer_Battered_Onion_Rings_-_RV90_-_20241107-133409.jpg'
  },
  {
    name: 'Capsicum',
    price: 15,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Green-Yellow-Red-Pepper-2009.jpg/330px-Green-Yellow-Red-Pepper-2009.jpg'
  },
  {
    name: 'Sweet corn',
    price: 38,
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Boiled_sweet_corn_on_the_cob_in_Indonesia.jpg/500px-Boiled_sweet_corn_on_the_cob_in_Indonesia.jpg'
  }
];

module.exports = { pizzas, ingredients };