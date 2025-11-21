"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle, AlertCircle, Send } from "lucide-react";

interface NewsletterProps {
  variant?: "default" | "compact";
}

export default function Newsletter({ variant = "default" }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus("idle");
        setMessage("");
      }, 5000);
    } catch (error) {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (variant === "compact") {
    return (
      <div className="w-full">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              disabled={status === "loading" || status === "success"}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/20 rounded-lg text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 text-sm transition-all"
            />
            {status === "success" && (
              <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
            )}
            {status === "error" && (
              <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
            )}
          </div>
          <button
            type="submit"
            disabled={status === "loading" || status === "success" || !email}
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm min-w-[140px]"
          >
            {status === "loading" ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : status === "success" ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Subscribed!
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Subscribe
              </>
            )}
          </button>
        </form>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-sm mt-2 ${status === "error" ? "text-red-400" : "text-green-400"}`}
          >
            {message}
          </motion.p>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative backdrop-blur-xl bg-gradient-to-br from-primary/10 via-secondary/5 to-primary/10 border border-primary/20 rounded-3xl p-10 md:p-14 overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary mb-8 shadow-lg shadow-primary/50"
        >
          <Mail className="w-10 h-10 text-white" />
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
          Stay in the Loop
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed">
          Subscribe to our newsletter for exclusive updates, industry insights, and the latest news delivered straight to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Mail className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={status === "loading" || status === "success"}
                className="w-full pl-10 pr-4 py-3 md:pl-14 md:pr-6 md:py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary disabled:opacity-50 text-sm md:text-base transition-all"
              />
              {status === "success" && (
                <CheckCircle className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-green-400" />
              )}
              {status === "error" && (
                <AlertCircle className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-5 h-5 md:w-6 md:h-6 text-red-400" />
              )}
            </div>
            
            <motion.button
              whileHover={{ scale: status === "loading" || status === "success" ? 1 : 1.02 }}
              whileTap={{ scale: status === "loading" || status === "success" ? 1 : 0.98 }}
              type="submit"
              disabled={status === "loading" || status === "success" || !email}
              className="px-6 py-3 md:px-10 md:py-5 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm md:text-base rounded-2xl hover:shadow-xl hover:shadow-primary/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 md:gap-3 min-w-[140px] md:min-w-[180px]"
            >
              {status === "loading" ? (
                <>
                  <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Subscribing...
                </>
              ) : status === "success" ? (
                <>
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6" />
                  Subscribed!
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 md:w-6 md:h-6" />
                  Subscribe Now
                </>
              )}
            </motion.button>
          </div>
        </form>

        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`mt-5 text-base font-medium ${status === "error" ? "text-red-400" : "text-green-400"}`}
          >
            {message}
          </motion.p>
        )}

        <p className="text-gray-500 text-sm mt-6">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </motion.div>
  );
}
