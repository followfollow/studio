"use client";

import type { CartItem, MenuItem } from "@/types";
import { createContext, useReducer, ReactNode, useMemo } from "react";

interface CartState {
  items: CartItem[];
}

interface CartContextType extends CartState {
  addToCart: (item: MenuItem) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: MenuItem }
  | { type: "UPDATE_QUANTITY"; payload: { id: string; quantity: number } }
  | { type: "REMOVE_ITEM"; payload: { id:string } }
  | { type: "CLEAR_CART" };

export const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItemIndex = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (existingItemIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += 1;
        return { ...state, items: updatedItems };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case "UPDATE_QUANTITY": {
      const updatedItems = state.items.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);
      return { ...state, items: updatedItems };
    }
    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload.id),
      };
    }
    case "CLEAR_CART":
      return { ...state, items: [] };
    default:
      return state;
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  const contextValue = useMemo(() => {
    const addToCart = (item: MenuItem) => {
      dispatch({ type: "ADD_ITEM", payload: item });
    };

    const updateQuantity = (itemId: string, quantity: number) => {
      dispatch({ type: "UPDATE_QUANTITY", payload: { id: itemId, quantity } });
    };

    const removeFromCart = (itemId: string) => {
      dispatch({ type: "REMOVE_ITEM", payload: { id: itemId } });
    };

    const clearCart = () => {
      dispatch({ type: "CLEAR_CART" });
    };
    
    const cartCount = state.items.reduce((count, item) => count + item.quantity, 0);
    const cartTotal = state.items.reduce((total, item) => total + item.price * item.quantity, 0);

    return {
      items: state.items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      cartCount,
      cartTotal,
    };
  }, [state]);

  return (
    <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>
  );
}
