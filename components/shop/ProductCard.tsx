"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/types";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, Zap } from "lucide-react";
import { useShop } from "@/context/ShopContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const [isAdding, setIsAdding] = useState(false);
  const router = useRouter();

  const price = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    // Use default attributes if available
    const defaultSize = product.attributes.size?.options[0];
    const defaultColor = product.attributes.color?.options[0];
    
    addToCart(product, 1, {
      size: defaultSize,
      color: defaultColor,
    });

    setTimeout(() => setIsAdding(false), 600);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    // Use default attributes
    const defaultSize = product.attributes.size?.options[0];
    const defaultColor = product.attributes.color?.options[0];
    
    addToCart(product, 1, {
      size: defaultSize,
      color: defaultColor,
    }, false);
    
    // Navigate to checkout
    setTimeout(() => {
      router.push("/shop/checkout");
    }, 100);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      <Link href={`/shop/product/${product.slug}`}>
        <div className="relative overflow-hidden rounded-2xl backdrop-blur-xl bg-white/5 border border-white/20 shadow-2xl hover:shadow-primary/20 hover:border-primary/50 transition-all">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gray-900">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {hasDiscount && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="px-3 py-1 bg-secondary text-white text-sm font-bold rounded-full"
                >
                  SALE
                </motion.span>
              )}
              {!product.inStock && (
                <span className="px-3 py-1 bg-red-500 text-white text-sm font-bold rounded-full">
                  OUT OF STOCK
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={handleWishlistToggle}
              className="absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all z-10"
              aria-label="Add to wishlist"
            >
              <Heart
                className={`w-5 h-5 transition-all ${
                  inWishlist ? "fill-red-500 text-red-500" : "text-white"
                }`}
              />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-gray-100 mb-2 line-clamp-1 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
              {product.shortDescription}
            </p>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-primary">
                ${price.toFixed(2)}
              </span>
              {hasDiscount && (
                <span className="text-lg text-gray-500 line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-600"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-400">({product.reviewCount})</span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="flex-1 py-2 px-3 md:py-2.5 md:px-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold text-xs md:text-sm rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5 md:w-4 md:h-4" />
                Buy Now
              </button>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || isAdding}
                className="flex-1 py-2 px-3 md:py-2.5 md:px-4 backdrop-blur-xl bg-white/5 border border-primary text-primary font-semibold text-xs md:text-sm rounded-lg hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4" />
                {isAdding ? "Added!" : "Add"}
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
