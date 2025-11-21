"use client";

import { useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import { getProductById } from "@/lib/shop-data";
import ShopNavbar from "@/components/shop/ShopNavbar";
import CartDrawer from "@/components/shop/CartDrawer";
import ProductCard from "@/components/shop/ProductCard";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlist } = useShop();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const wishlistProducts = wishlist
    .map((item) => getProductById(item.productId))
    .filter((product): product is NonNullable<typeof product> => product !== undefined);

  return (
    <>
      <ShopNavbar />
      <CartDrawer />

      <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-6">
              <Heart className="w-12 h-12 text-red-500 fill-red-500" />
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient">
                My Wishlist
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              {wishlistProducts.length > 0
                ? `You have ${wishlistProducts.length} ${wishlistProducts.length === 1 ? "item" : "items"} saved`
                : "Start adding items you love"}
            </p>
          </motion.div>

          {/* Wishlist Content */}
          {wishlistProducts.length > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="text-center py-20"
            >
              <div className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-12 max-w-md mx-auto">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                  <Heart className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-3xl font-bold text-gray-100 mb-4">Your wishlist is empty</h2>
                <p className="text-gray-400 mb-8">
                  Save your favorite items here by clicking the heart icon on any product
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Start Shopping
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
