"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Package, Truck, Mail } from "lucide-react";
import Link from "next/link";

export default function OrderSuccessPage() {
  const [orderNumber] = useState(() => {
    return `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
  });

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full backdrop-blur-xl bg-white/5 border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl relative z-10"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-8"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
            <CheckCircle2 className="w-14 h-14 text-white" />
          </div>
        </motion.div>

        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            Order Confirmed!
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          <div className="inline-block px-6 py-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl">
            <p className="text-sm text-gray-400 mb-1">Order Number</p>
            <p className="text-2xl font-bold text-primary">{orderNumber}</p>
          </div>
        </motion.div>

        {/* Order Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <div className="text-center p-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-gray-200 mb-1">Confirmation Email</h3>
            <p className="text-sm text-gray-400">Sent to your inbox</p>
          </div>

          <div className="text-center p-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-secondary/20 flex items-center justify-center">
              <Package className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-gray-200 mb-1">Processing</h3>
            <p className="text-sm text-gray-400">1-2 business days</p>
          </div>

          <div className="text-center p-4 backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500/20 flex items-center justify-center">
              <Truck className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-gray-200 mb-1">Delivery</h3>
            <p className="text-sm text-gray-400">3-5 business days</p>
          </div>
        </motion.div>

        {/* Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="backdrop-blur-xl bg-white/5 border border-white/20 rounded-xl p-6 mb-8"
        >
          <h3 className="font-semibold text-gray-200 mb-3">What's Next?</h3>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>You'll receive an order confirmation email shortly</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>We'll send you tracking information once your order ships</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Expected delivery: 3-5 business days</span>
            </li>
          </ul>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/shop"
            className="flex-1 py-4 px-6 bg-gradient-to-r from-primary to-secondary text-white font-bold text-center rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="flex-1 py-4 px-6 backdrop-blur-xl bg-white/10 border border-white/20 text-gray-200 font-bold text-center rounded-xl hover:bg-white/20 transition-all"
          >
            Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
