"use client";

"use client";

import { useState, useEffect } from "react";
import ProductCard from "@/components/shop/ProductCard";
import FilterSidebar, { FilterState } from "@/components/shop/FilterSidebar";
import ShopNavbar from "@/components/shop/ShopNavbar";
import CartDrawer from "@/components/shop/CartDrawer";
import { products, categories } from "@/lib/shop-data";
import { motion, AnimatePresence } from "framer-motion";
import { Grid, List, SlidersHorizontal, X } from "lucide-react";

export default function ShopPage() {
  // Scroll to top on mount - more robust approach
  useEffect(() => {
    // Immediate scroll
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Also disable scroll restoration
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    sortBy: "newest",
    priceRange: [0, 1000],
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Apply filters and sorting
  let filteredProducts = [...products];

  // Filter by category
  if (filters.category !== "all") {
    filteredProducts = filteredProducts.filter((p) => p.category.slug === filters.category);
  }

  // Filter by price range
  filteredProducts = filteredProducts.filter((p) => {
    const price = p.salePrice || p.price;
    return price >= filters.priceRange[0] && price <= filters.priceRange[1];
  });

  // Sort
  switch (filters.sortBy) {
    case "price-low-high":
      filteredProducts.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceA - priceB;
      });
      break;
    case "price-high-low":
      filteredProducts.sort((a, b) => {
        const priceA = a.salePrice || a.price;
        const priceB = b.salePrice || b.price;
        return priceB - priceA;
      });
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "popular":
      filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default: // newest
      filteredProducts.reverse();
  }

  return (
    <>
      <ShopNavbar />
      <CartDrawer />
      
      <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" suppressHydrationWarning>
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
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gradient">
              Aura Clothing
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              Discover premium clothing and accessories for the modern lifestyle
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar Filters (Desktop) */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="sticky top-32 backdrop-blur-xl bg-white/5 border border-white/20 rounded-2xl p-6 shadow-2xl">
                <FilterSidebar categories={categories} onFilterChange={setFilters} />
              </div>
            </aside>

            {/* Products Grid */}
            <main className="lg:col-span-9">
              {/* Toolbar */}
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <p className="text-gray-400">
                    Showing <span className="text-primary font-semibold">{filteredProducts.length}</span> products
                  </p>
                  
                  {/* Mobile Filter Button */}
                  <button
                    onClick={() => setIsMobileFilterOpen(true)}
                    className="lg:hidden px-4 py-2 backdrop-blur-xl bg-white/5 border border-white/20 rounded-lg text-gray-300 hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span className="text-sm font-semibold">Filters</span>
                  </button>
                </div>

                {/* View Mode Toggle */}
                <div className="flex gap-2 p-1 backdrop-blur-xl bg-white/5 border border-white/20 rounded-lg">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "grid" ? "bg-primary text-white" : "text-gray-400 hover:text-gray-200"
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded transition-colors ${
                      viewMode === "list" ? "bg-primary text-white" : "text-gray-400 hover:text-gray-200"
                    }`}
                    aria-label="List view"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Products */}
              {filteredProducts.length > 0 ? (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
                      : "space-y-6"
                  }
                >
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-400 mb-4">No products found</p>
                  <p className="text-gray-500">Try adjusting your filters</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>

      {/* Mobile Filter Sidebar */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-80 bg-gray-900 shadow-2xl z-50 lg:hidden overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 sticky top-0 bg-gray-900 z-10">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="w-6 h-6 text-primary" />
                  <h2 className="text-2xl font-bold text-gray-100">Filters</h2>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-10 h-10 rounded-full backdrop-blur-xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all"
                  aria-label="Close filters"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filter Content */}
              <div className="p-6">
                <FilterSidebar categories={categories} onFilterChange={(newFilters) => {
                  setFilters(newFilters);
                  setIsMobileFilterOpen(false);
                }} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
