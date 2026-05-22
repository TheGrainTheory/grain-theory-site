"use client";
import { createContext, useContext } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  weight: string;
  quantity: number;
  emoji: string;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  total: number;
  count: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const CartContext = createContext<CartContextType>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  total: 0,
  count: 0,
  isOpen: false,
  setIsOpen: () => {},
});

export const useCart = () => useContext(CartContext);
