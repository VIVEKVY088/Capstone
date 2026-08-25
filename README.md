# Pizzeria — MERN Capstone Project

A full-stack Pizzeria web application built with the **MERN stack**
(MongoDB, Express.js, React, Node.js).

Users can view pizzas, add them to the cart, build a custom pizza with
dynamic ingredient pricing, manage quantities, and complete a simple
checkout.

---

## Technologies Used

- **Frontend:** React, React Router, Axios, plain CSS (Vite build tool)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ODM)

---

## Folder Structure

```
Capstone/
├── server/
│   ├── models/
│   │   ├── Pizza.js
│   │   └── Ingredient.js
│   ├── routes/
│   │   ├── pizzaRoutes.js
│   │   └── ingredientRoutes.js
│   ├── controllers/
│   │   ├── pizzaController.js
│   │   └── ingredientController.js
│   ├── seed/
│   │   ├── seedData.js
│   │   └── seed.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── client/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── SafeImage.jsx
    │   │   ├── PizzaCard.jsx
    │   │   ├── IngredientItem.jsx
    │   │   └── CartItem.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── OrderPizza.jsx
    │   │   ├── BuildPizza.jsx
    │   │   └── Cart.jsx
    │   ├── context/
    │   │   └── CartContext.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    │
    ├── .env
    └── package.json
```

---

## Environment Variables

### Backend — `server/.env`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/pizzeria
```

### Frontend — `client/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## MongoDB Setup

1. Install MongoDB Community Edition from
   <https://www.mongodb.com/try/download/community>.
2. Start the MongoDB service. On Windows:

   ```bash
   net start MongoDB
   ```

3. The app uses the local database `mongodb://127.0.0.1:27017/pizzeria`.
   You can point `MONGODB_URI` to MongoDB Atlas if you prefer.

---

## Seed the Database

Run this from the `server` folder:

```bash
cd server
npm install
npm run seed
```

This inserts 5 pizzas and 13 ingredients into MongoDB.

---

## Run the Backend

From the `server` folder:

```bash
cd server
npm install
npm run dev      # uses nodemon for auto-restart
# or
npm start        # plain node
```

The API runs at <http://localhost:5000>.

---

## Run the Frontend

From the `client` folder:

```bash
cd client
npm install
npm run dev
```

Open <http://localhost:5173> in your browser.

---

## API Endpoints

| Method | Endpoint           | Description                  |
| ------ | ------------------ | ---------------------------- |
| GET    | `/api/pizzas`      | Get all pizzas               |
| GET    | `/api/pizzas/:id`  | Get a single pizza by id     |
| GET    | `/api/ingredients` | Get all ingredients          |

---

## Features

- View pizzas (name, description, price, image, Veg/Non-Veg, ingredients, toppings)
- Add pizzas to cart
- Build a custom pizza with live ingredient pricing
- Cart quantity +/− controls
- Remove items and clear cart
- Accurate subtotal, billing lines (Pizza + Ingredients) and total
- Checkout validation and order confirmation
- Cart persists in `localStorage` across refreshes

---

## Notes

- No authentication, payment gateway or admin panel — this is a
  capstone-level simple e-commerce flow.
- Pizza/ingredient images are stable public internet URLs from
  Unsplash/Wikimedia; the UI falls back to a letter tile if an image
  ever fails to load.