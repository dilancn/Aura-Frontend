"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product, CartItem, WishlistItem, ShopContextType } from "@/lib/types";

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("aura-cart");
    const savedWishlist = localStorage.getItem("aura-wishlist");
    
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart from localStorage", e);
      }
    }
    
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist from localStorage", e);
      }
    }
    
    setIsHydrated(true);
  }, []);

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("aura-cart", JSON.stringify(cart));
    }
  }, [cart, isHydrated]);

  // Save to localStorage whenever wishlist changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("aura-wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, isHydrated]);

  const addToCart = (product: Product, quantity: number, attributes: { size?: string; color?: string }, openDrawer = true) => {
    setCart((prevCart) => {
      // Check if item with same product and attributes already exists
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedAttributes.size === attributes.size &&
          item.selectedAttributes.color === attributes.color
      );

      if (existingIndex > -1) {
        // Update quantity
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + quantity,
        };
        return newCart;
      } else {
        // Add new item
        return [...prevCart, { product, quantity, selectedAttributes: attributes }];
      }
    });
    
    // Open cart drawer only if requested
    if (openDrawer) {
      setIsDrawerOpen(true);
    }
  };

  const removeFromCart = (productId: string, attributes: { size?: string; color?: string }) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedAttributes.size === attributes.size &&
            item.selectedAttributes.color === attributes.color
          )
      )
    );
  };

  const updateQuantity = (productId: string, quantity: number, attributes: { size?: string; color?: string }) => {
    if (quantity <= 0) {
      removeFromCart(productId, attributes);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId &&
        item.selectedAttributes.size === attributes.size &&
        item.selectedAttributes.color === attributes.color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => {
    const price = item.product.salePrice || item.product.price;
    return total + price * item.quantity;
  }, 0);

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const toggleWishlist = (productId: string) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.find((item) => item.productId === productId);
      if (exists) {
        return prevWishlist.filter((item) => item.productId !== productId);
      } else {
        return [...prevWishlist, { productId }];
      }
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.productId === productId);
  };

  const value: ShopContextType = {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
    toggleWishlist,
    isInWishlist,
    isDrawerOpen,
    setIsDrawerOpen,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
}
