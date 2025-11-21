"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, CheckCircle, AlertCircle } from "lucide-react";
import { useNewsletter } from "@/lib/hooks/useNewsletter";

const socialLinks = [
  { name: "Twitter", href: "#", icon: "𝕏" },
  { name: "LinkedIn", href: "#", icon: "in" },
  { name: "GitHub", href: "#", icon: "⚡" },
  { name: "Instagram", href: "#", icon: "📷" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { email, setEmail, status, message, handleSubmit } = useNewsletter();

  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-black/40 to-black/60 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6 mb-12">
          
          {/* Brand + Shop Now - spans 2 cols on mobile, 3 cols on desktop */}
          <div className="col-span-2 lg:col-span-3 space-y-6">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-gradient mb-3">Aura</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                Visualizing the future with generative AI and data visualization
              </p>
            </div>
            <div className="md:text-center lg:text-left">
              <Link 
                href="/shop" 
                className="inline-block w-full md:w-auto text-center px-5 py-2.5 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-lg hover:scale-105 transition-all text-sm border border-white/20 relative overflow-hidden group shadow-[0_0_25px_rgba(139,92,246,0.6),0_0_50px_rgba(139,92,246,0.3)] hover:shadow-[0_0_35px_rgba(139,92,246,0.8),0_0_70px_rgba(139,92,246,0.4)]"
              >
                <span className="relative z-10">Shop Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              </Link>
            </div>
          </div>

          {/* Quick Links - 1 col on mobile (in 2-col row), 2 cols on desktop */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-primary transition-colors text-sm">Blog</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Company - 2 cols, shows in row with Quick Links on mobile */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-400 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/careers" className="text-gray-400 hover:text-primary transition-colors text-sm">Careers</Link></li>
              <li><Link href="/press" className="text-gray-400 hover:text-primary transition-colors text-sm">Press</Link></li>
            </ul>
          </div>

          {/* Contact - spans 2 cols on mobile, 1 col on tablet, 2 cols on desktop */}
          <div className="col-span-2 md:col-span-1 lg:col-span-2">
            <h4 className="text-sm font-bold text-gray-300 mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:info@aura.com" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-start gap-3">
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>info@aura.com</span>
                </a>
              </li>
              <li>
                <div className="text-gray-400 text-sm flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>San Francisco, CA</span>
                </div>
              </li>
              <li>
                <a href="tel:+15551234567" className="text-gray-400 hover:text-primary transition-colors text-sm flex items-start gap-3">
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter - spans 2 cols on mobile, 1 col on tablet, 3 cols on desktop */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <div>
              <h5 className="text-xs font-bold text-gray-400 mb-3 uppercase tracking-wider">Newsletter</h5>
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    disabled={status === "loading" || status === "success"}
                    className="w-full px-3 py-3 bg-white/5 border border-white/10 rounded-lg text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all disabled:opacity-50"
                  />
                  {status === "success" && (
                    <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                  )}
                  {status === "error" && (
                    <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-red-500" />
                  )}
                </div>
                <button 
                  type="submit"
                  disabled={status === "loading" || status === "success" || !email}
                  className="w-full px-3 py-3 bg-transparent hover:bg-gradient-to-r hover:from-primary hover:to-secondary text-white font-medium rounded-lg transition-all text-sm border border-transparent relative group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="absolute inset-0 rounded-lg p-[1px] bg-gradient-to-r from-primary to-secondary -z-10" />
                  <div className="absolute inset-[1px] bg-black rounded-lg -z-10 group-hover:bg-transparent transition-colors duration-300" />
                  <span className="relative z-10 group-hover:text-white transition-colors">
                    {status === "loading" ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Loading...
                      </div>
                    ) : status === "success" ? (
                      "Subscribed!"
                    ) : (
                      "Subscribe"
                    )}
                  </span>
                </button>
                {message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`text-xs mt-1 ${status === "error" ? "text-red-400" : "text-green-400"}`}
                  >
                    {message}
                  </motion.p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all text-gray-400 hover:text-primary"
                  aria-label={social.name}
                >
                  <span className="text-base">{social.icon}</span>
                </motion.a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="text-gray-400 hover:text-primary transition-colors text-xs">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary transition-colors text-xs">Terms of Service</Link>
              <Link href="/cookies" className="text-gray-400 hover:text-primary transition-colors text-xs">Cookie Policy</Link>
            </div>

            {/* Copyright */}
            <p className="text-sm text-gray-500">
              © {currentYear} Aura. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
