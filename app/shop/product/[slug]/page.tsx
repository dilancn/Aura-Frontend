"use client";

import { useParams } from "next/navigation";
import { useShop } from "@/context/ShopContext";
import { getProductBySlug, getRelatedProducts } from "@/lib/shop-data";
import ShopNavbar from "@/components/shop/ShopNavbar";
import CartDrawer from "@/components/shop/CartDrawer";
import ProductGallery from "@/components/shop/ProductGallery";
import Tabs from "@/components/shop/Tabs";
import ProductCard from "@/components/shop/ProductCard";
import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, ShoppingCart, Minus, Plus, Star, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.attributes.size?.options[0]
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.attributes.color?.options[0]
  );
  const [isAdding, setIsAdding] = useState(false);

  if (!product) {
    return (
      <>
        <ShopNavbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-100 mb-4">Product Not Found</h1>
            <Link href="/shop" className="text-primary hover:underline">
              Return to Shop
            </Link>
          </div>
        </div>
      </>
    );
  }

  const relatedProducts = getRelatedProducts(product.id);
  const price = product.salePrice || product.price;
  const hasDiscount = product.salePrice && product.salePrice < product.price;
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product, quantity, {
      size: selectedSize,
      color: selectedColor,
    });
    setTimeout(() => setIsAdding(false), 1000);
  };

  const handleBuyNow = () => {
    // Add to cart without opening drawer
    addToCart(product, quantity, {
      size: selectedSize,
      color: selectedColor,
    }, false);
    // Navigate to checkout immediately without opening drawer
    setTimeout(() => {
      router.push("/shop/checkout");
    }, 100);
  };

  return (
    <>
      <ShopNavbar />
      <CartDrawer />

      <div className="min-h-screen pt-24 md:pt-32 pb-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
          {/* Breadcrumbs */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-sm text-gray-400 mb-8"
          >
            <Link href="/shop" className="hover:text-primary transition-colors">
              Shop
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link
              href={`/shop?category=${product.category.slug}`}
              className="hover:text-primary transition-colors"
            >
              {product.category.name}
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-200">{product.name}</span>
          </motion.nav>

          {/* Top Section: Gallery + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
            {/* Left: Gallery */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <ProductGallery images={product.images} productName={product.name} />
            </motion.div>

            {/* Right: Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Title */}
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating)
                              ? "text-yellow-400 fill-yellow-400"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-400">
                      {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-primary">${price.toFixed(2)}</span>
                {hasDiscount && (
                  <>
                    <span className="text-2xl text-gray-500 line-through">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="px-3 py-1 bg-secondary text-white text-sm font-bold rounded-full">
                      SAVE {Math.round(((product.price - price) / product.price) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Short Description */}
              <p className="text-lg text-gray-300 leading-relaxed">{product.shortDescription}</p>

              {/* Stock Status */}
              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <>
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-400 font-semibold">In Stock ({product.stockCount} available)</span>
                  </>
                ) : (
                  <>
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-red-400 font-semibold">Out of Stock</span>
                  </>
                )}
              </div>

              {/* Size Selector */}
              {product.attributes.size && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">
                    Select Size
                  </label>
                  <div className="flex gap-2">
                    {product.attributes.size.options.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-3 py-2 md:px-6 md:py-3 rounded-lg font-semibold transition-all text-sm md:text-base ${
                          selectedSize === size
                            ? "bg-primary text-white border-2 border-primary"
                            : "bg-white/5 border-2 border-white/20 text-gray-300 hover:border-white/40"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Selector */}
              {product.attributes.color && (
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">
                    Select Color
                  </label>
                  <div className="flex gap-3">
                    {product.attributes.color.options.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-3 py-2 md:px-6 md:py-3 rounded-lg font-semibold transition-all text-sm md:text-base ${
                          selectedColor === color
                            ? "bg-primary text-white border-2 border-primary"
                            : "bg-white/5 border-2 border-white/20 text-gray-300 hover:border-white/40"
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Actions */}
              <div className="space-y-4">
                {/* Quantity */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">
                    Quantity
                  </label>
                  <div className="flex items-center gap-3 px-6 py-3 backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl w-fit">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-bold text-xl">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                      disabled={quantity >= product.stockCount}
                      className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 md:gap-4">
                  {/* Buy Now - Primary Action */}
                  <motion.button
                    whileHover={{ scale: product.inStock ? 1.02 : 1 }}
                    whileTap={{ scale: product.inStock ? 0.98 : 1 }}
                    onClick={handleBuyNow}
                    disabled={!product.inStock}
                    className="flex-1 py-3 px-4 md:py-4 md:px-8 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm md:text-lg rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 md:gap-3"
                  >
                    <Zap className="w-5 h-5 md:w-6 md:h-6" />
                    Buy Now
                  </motion.button>

                  {/* Add to Cart - Secondary Action */}
                  <motion.button
                    whileHover={{ scale: product.inStock ? 1.02 : 1 }}
                    whileTap={{ scale: product.inStock ? 0.98 : 1 }}
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAdding}
                    className="flex-1 py-3 px-4 md:py-4 md:px-8 backdrop-blur-xl bg-white/5 border-2 border-primary text-primary font-bold text-sm md:text-lg rounded-xl hover:bg-white/10 hover:shadow-lg hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 md:gap-3"
                  >
                    <ShoppingCart className="w-5 h-5 md:w-6 md:h-6" />
                    <span className="hidden sm:inline">{isAdding ? "Added!" : "Add to Cart"}</span>
                    <span className="sm:hidden">{isAdding ? "Added!" : "Add"}</span>
                  </motion.button>

                  {/* Wishlist */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleWishlist(product.id)}
                    className="w-12 h-12 md:w-14 md:h-14 rounded-xl backdrop-blur-xl bg-white/5 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all"
                    aria-label="Toggle wishlist"
                  >
                    <Heart
                      className={`w-5 h-5 md:w-6 md:h-6 transition-all ${
                        inWishlist ? "fill-red-500 text-red-500" : "text-gray-300"
                      }`}
                    />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Middle Section: Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-20 backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-8"
          >
            <Tabs
              tabs={[
                {
                  id: "description",
                  label: "Description",
                  content: (
                    <div
                      className="prose prose-invert max-w-none"
                      dangerouslySetInnerHTML={{ __html: product.fullDescription }}
                    />
                  ),
                },
                {
                  id: "additional-info",
                  label: "Additional Information",
                  content: (
                    <div className="space-y-3">
                      <table className="w-full">
                        <tbody>
                          {product.brand && (
                            <tr className="border-b border-white/10">
                              <td className="py-3 pr-4 text-gray-400 font-semibold">Brand</td>
                              <td className="py-3 text-gray-200">{product.brand}</td>
                            </tr>
                          )}
                          {product.weight && (
                            <tr className="border-b border-white/10">
                              <td className="py-3 pr-4 text-gray-400 font-semibold">Weight</td>
                              <td className="py-3 text-gray-200">{product.weight}</td>
                            </tr>
                          )}
                          {product.dimensions && (
                            <tr className="border-b border-white/10">
                              <td className="py-3 pr-4 text-gray-400 font-semibold">Dimensions</td>
                              <td className="py-3 text-gray-200">{product.dimensions}</td>
                            </tr>
                          )}
                          {product.materials && (
                            <tr className="border-b border-white/10">
                              <td className="py-3 pr-4 text-gray-400 font-semibold">Materials</td>
                              <td className="py-3 text-gray-200">{product.materials}</td>
                            </tr>
                          )}
                          <tr className="border-b border-white/10">
                            <td className="py-3 pr-4 text-gray-400 font-semibold">SKU</td>
                            <td className="py-3 text-gray-200">{product.sku}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ),
                },
                {
                  id: "reviews",
                  label: `Reviews (${product.reviewCount})`,
                  content: (
                    <div className="space-y-6">
                      {product.reviews.length > 0 ? (
                        product.reviews.map((review) => (
                          <div
                            key={review.id}
                            className="p-6 backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl"
                          >
                            <div className="flex items-start gap-4">
                              {review.avatar && (
                                <img
                                  src={review.avatar}
                                  alt={review.author}
                                  className="w-12 h-12 rounded-full"
                                />
                              )}
                              <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-bold text-gray-100">{review.author}</h4>
                                  <span className="text-sm text-gray-400">{review.date}</span>
                                </div>
                                <div className="flex mb-3">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-4 h-4 ${
                                        i < review.rating
                                          ? "text-yellow-400 fill-yellow-400"
                                          : "text-gray-600"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <p className="text-gray-300">{review.content}</p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-center text-gray-400 py-8">No reviews yet. Be the first to review!</p>
                      )}
                    </div>
                  ),
                },
              ]}
            />
          </motion.div>

          {/* Bottom Section: Related Products */}
          {relatedProducts.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 className="text-3xl font-bold text-gray-100 mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
