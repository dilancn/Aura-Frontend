"use client";

import { useShop } from "@/context/ShopContext";
import ShopNavbar from "@/components/shop/ShopNavbar";
import CartDrawer from "@/components/shop/CartDrawer";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

export default function CartPage() {
  const { cart, cartTotal, cartCount, removeFromCart, updateQuantity } = useShop();

  const shippingCost = cartTotal > 100 ? 0 : 9.99;
  const tax = cartTotal * 0.1;
  const total = cartTotal + shippingCost + tax;

  return (
    <>
      <ShopNavbar />
      <CartDrawer />

      <div className="min-h-screen pt-32 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity:0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 text-gradient">Shopping Cart</h1>
            <p className="text-gray-400 mb-12">{cartCount} items in your cart</p>
          </motion.div>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-gray-600" />
              <h2 className="text-3xl font-bold text-gray-300 mb-4">Your cart is empty</h2>
              <p className="text-gray-500 mb-8">Add some amazing products!</p>
              <Link
                href="/shop"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:scale-105 transition-transform"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cart.map((item, index) => {
                  const price = item.product.salePrice || item.product.price;
                  return (
                    <motion.div
                      key={`${item.product.id}-${item.selectedAttributes.size}-${item.selectedAttributes.color}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6 p-6 backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl"
                    >
                      <div className="relative w-32 h-32 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <Link
                          href={`/shop/product/${item.product.slug}`}
                          className="text-xl font-bold text-gray-100 hover:text-primary transition-colors mb-2 block"
                        >
                          {item.product.name}
                        </Link>
                        <div className="text-gray-400 mb-4">
                          {item.selectedAttributes.size && (
                            <span>Size: {item.selectedAttributes.size}</span>
                          )}
                          {item.selectedAttributes.size && item.selectedAttributes.color && " • "}
                          {item.selectedAttributes.color && (
                            <span>Color: {item.selectedAttributes.color}</span>
                          )}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                  item.selectedAttributes
                                )
                              }
                              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                            <button
                              onClick={() =>
                                updateQuantity(
                                  item.product.id,
                                  item.quantity + 1,
                                  item.selectedAttributes
                                )
                              }
                              className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">
                              ${(price * item.quantity).toFixed(2)}
                            </p>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.selectedAttributes)}
                              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors mt-2"
                            >
                              <Trash2 className="w-4 h-4" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-32 backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-6 shadow-2xl">
                  <h2 className="text-2xl font-bold text-gray-100 mb-6">Order Summary</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-300">
                      <span>Subtotal ({cartCount} items)</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Shipping</span>
                      <span>{shippingCost === 0 ? "FREE" : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    {cartTotal <= 100 && (
                      <p className="text-sm text-primary">
                        Spend ${(100 - cartTotal).toFixed(2)} more for FREE shipping!
                      </p>
                    )}
                    <div className="flex justify-between text-gray-300">
                      <span>Tax (estimated)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <div className="flex justify-between text-xl font-bold">
                        <span className="text-gray-100">Total</span>
                        <span className="text-primary">${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/shop/checkout"
                    className="block w-full py-4 text-center bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg rounded-xl hover:scale-105 transition-transform flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-5 h-5" />
                  </Link>

                  <Link
                    href="/shop"
                    className="block w-full mt-3 py-4 text-center border border-primary text-primary font-semibold rounded-xl hover:bg-primary/10 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
