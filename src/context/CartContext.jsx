import { createContext, useState, useEffect } from "react";
import api from "../services/api";

/* eslint-disable react-refresh/only-export-components */

// Chỉ export Context và Provider
// eslint-disable-next-line react-refresh/only-export-components

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(0);

  const fetchCartCount = () => {
    api
      .get("/auth/user/")
      .then((response) => {
        if (response.data.is_authenticated) {
          setCartItems(response.data.cart_items);
        } else {
          setCartItems(0);
        }
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartItems, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
}
