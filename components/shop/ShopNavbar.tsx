"use client";

import Link from "next/link";
import { useShop } from "@/context/ShopContext";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, ArrowLeft } from "lucide-react";
import { usePathname } from "next/navigation";

export default function ShopNavbar() {
  const { cartCount, wishlist, setIsDrawerOpen } = useShop();
  const pathname = usePathname();
  
  // Determine if we're on the main shop page
  const isMainShopPage = pathname === "/shop";

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/10"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Back Button */}
          {isMainShopPage ? (
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-semibold text-sm md:text-base">Back to Home</span>
            </Link>
          ) : (
            <Link
              href="/shop"
              className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-semibold text-sm md:text-base">Back to Shop</span>
            </Link>
          )}

          {/* Center: Logo - Hidden on mobile to prevent overlap */}
          <Link href="/shop" className="absolute left-1/2 -translate-x-1/2 hidden md:block">
            <motion.h1
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold text-gradient"
            >
              Aura Shop
            </motion.h1>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Wishlist */}
            <Link
              href="/shop/wishlist"
              className="relative p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 md:w-6 md:h-6 text-gray-300" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative p-1 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-5 h-5 md:w-6 md:h-6 text-gray-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
