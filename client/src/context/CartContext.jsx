import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

const STORAGE_KEY = 'pizzeria-cart';

// Base price used for a "Custom Pizza"
export const BASE_PIZZA_PRICE = 199;

// Generate a short, unique order id shown to the customer at checkout
const makeOrderId = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${timestamp}-${randomPart}`;
};

// Read the cart from localStorage once (so refresh keeps the cart)
const loadCartFromStorage = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('Could not read cart from storage:', error.message);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(loadCartFromStorage);

  // Keep localStorage in sync whenever the cart changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (pizza) => {
    setItems((currentItems) => {
      // Custom pizzas always get a fresh cart line.
      if (pizza.custom) {
        const customItem = {
          key: `custom-${Date.now()}`,
          name: pizza.name,
          image: pizza.image,
          basePrice: pizza.basePrice,
          ingredientTotal: pizza.ingredientTotal,
          ingredients: pizza.ingredients || [],
          type: pizza.type || 'Custom',
          quantity: 1,
          custom: true
        };
        return [...currentItems, customItem];
      }

      // Menu pizzas: increase quantity if the same pizza is already in the cart.
      const existingIndex = currentItems.findIndex(
        (item) => item.key === pizza.id && !item.custom
      );

      if (existingIndex !== -1) {
        const updatedItems = [...currentItems];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1
        };
        return updatedItems;
      }

      const regularItem = {
        key: pizza.id,
        name: pizza.name,
        image: pizza.image,
        price: pizza.price,
        ingredients: pizza.ingredients || [],
        type: pizza.type || 'Veg',
        quantity: 1,
        custom: false
      };
      return [...currentItems, regularItem];
    });
  };

  const increaseQuantity = (key) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (key) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const removeItem = (key) => {
    setItems((currentItems) => currentItems.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  // Number of items shown in the navbar
  const cartCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  // Helpers to split menu pizza value vs custom ingredient value
  const itemBase = (item) => (item.custom ? item.basePrice : item.price);

  // Subtotal = pizza base values + custom ingredient values
  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) =>
          total + itemBase(item) * item.quantity + (item.ingredientTotal || 0) * item.quantity,
        0
      ),
    [items]
  );

  // "Pizza" billed line (regular pizzas + custom base prices)
  const pizzaBilled = useMemo(
    () => items.reduce((total, item) => total + itemBase(item) * item.quantity, 0),
    [items]
  );

  // "Ingredients" billed line for custom pizzas only
  const ingredientsBilled = useMemo(
    () =>
      items.reduce(
        (total, item) => total + (item.custom ? (item.ingredientTotal || 0) * item.quantity : 0),
        0
      ),
    [items]
  );

  // Validate pizza data used to build an order
  const isValidCartItem = (item) => {
    if (!item.name || !item.quantity || item.quantity < 1) return false;
    if (item.custom) {
      const baseOk = typeof item.basePrice === 'number' && item.basePrice >= 0;
      return baseOk;
    }
    return typeof item.price === 'number' && item.price > 0;
  };

  // Pay / checkout step
  const checkout = () => {
    if (items.length === 0) {
      return { ok: false, message: 'Your cart is empty.' };
    }

    for (const item of items) {
      if (!isValidCartItem(item)) {
        return { ok: false, message: `Invalid item: ${item.name}. Please review your cart.` };
      }
    }

    const totalAmount = subtotal;
    const orderId = makeOrderId();
    clearCart();
    return {
      ok: true,
      orderId,
      message: `Order placed successfully!\nYour Order ID: ${orderId}\nTotal amount: \u20B9${totalAmount}`
    };
  };

  const value = {
    items,
    cartCount,
    subtotal,
    pizzaBilled,
    ingredientsBilled,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    checkout
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
};