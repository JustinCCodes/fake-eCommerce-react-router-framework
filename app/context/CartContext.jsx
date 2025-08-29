import { useState, useEffect, useMemo, useCallback } from "react";
import { addItem, removeItem, updateItem } from "../utils/cartUtils.js";
import { CartContext } from "../hooks/useCart.js";

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const storedCartItems = localStorage.getItem("cartItems");
      if (storedCartItems) {
        const parsedItems = JSON.parse(storedCartItems);
        setCartItems(parsedItems);
        if (parsedItems.length > 0) {
          setIsCartOpen(true);
        }
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const openCart = useCallback(() => setIsCartOpen(true), []);

  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const addToCart = useCallback(
    (product) => {
      const newCartItems = addItem(cartItems, product);
      setCartItems(newCartItems);
      setIsCartOpen(true);
    },
    [cartItems]
  );

  const removeFromCart = useCallback(
    (productId) => {
      const newCartItems = removeItem(cartItems, productId);
      setCartItems(newCartItems);
      if (newCartItems.length === 0) {
        setIsCartOpen(false);
      }
    },
    [cartItems]
  );

  const updateQuantity = useCallback(
    (productId, newQuantity) => {
      const newCartItems = updateItem(cartItems, productId, newQuantity);
      setCartItems(newCartItems);
    },
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      isCartOpen,
      addToCart,
      removeFromCart,
      toggleCart,
      updateQuantity,
    }),
    [
      cartItems,
      isCartOpen,
      addToCart,
      removeFromCart,
      toggleCart,
      updateQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
