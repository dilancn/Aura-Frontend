"use client";

import { useState } from "react";
import { Category } from "@/lib/types";
import { motion } from "framer-motion";
import { SlidersHorizontal } from "lucide-react";

interface FilterSidebarProps {
  categories: Category[];
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  sortBy: string;
  priceRange: [number, number];
}

export default function FilterSidebar({ categories, onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    sortBy: "newest",
    priceRange: [0, 1000],
  });

  const handleCategoryChange = (category: string) => {
    const newFilters = { ...filters, category };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSortChange = (sortBy: string) => {
    const newFilters = { ...filters, sortBy };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handlePriceChange = (value: number, index: 0 | 1) => {
    const newPriceRange: [number, number] = [...filters.priceRange] as [number, number];
    newPriceRange[index] = value;
    const newFilters = { ...filters, priceRange: newPriceRange };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-white/10">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h2 className="text-xl font-bold text-gray-100">Filters</h2>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Category
        </h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="radio"
              name="category"
              value="all"
              checked={filters.category === "all"}
              onChange={() => handleCategoryChange("all")}
              className="w-4 h-4 text-primary focus:ring-primary"
            />
            <span className="text-gray-300 group-hover:text-primary transition-colors">
              All Products
            </span>
          </label>
          {categories.map((category) => (
            <label key={category.id} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                value={category.slug}
                checked={filters.category === category.slug}
                onChange={() => handleCategoryChange(category.slug)}
                className="w-4 h-4 text-primary focus:ring-primary"
              />
              <span className="text-gray-300 group-hover:text-primary transition-colors">
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Sort By
        </h3>
        <select
          value={filters.sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary/50 transition-all"
        >
          <option value="newest">Newest</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="popular">Most Popular</option>
        </select>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Price Range
        </h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <input
              type="number"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(Number(e.target.value), 0)}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
              min="0"
              max={filters.priceRange[1]}
            />
            <span className="text-gray-400">-</span>
            <input
              type="number"
              value={filters.priceRange[1]}
              onChange={(e) => handlePriceChange(Number(e.target.value), 1)}
              className="w-full px-4 py-2 bg-white/5 border border-white/20 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary"
              min={filters.priceRange[0]}
              max="10000"
            />
          </div>
          <div className="text-center text-sm text-gray-400">
            ${filters.priceRange[0]} - ${filters.priceRange[1]}
          </div>
        </div>
      </div>

      {/* Reset Filters */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          const resetFilters = {
            category: "all",
            sortBy: "newest",
            priceRange: [0, 1000] as [number, number],
          };
          setFilters(resetFilters);
          onFilterChange(resetFilters);
        }}
        className="w-full py-3 px-4 bg-white/5 border border-white/20 rounded-xl text-gray-300 font-semibold hover:bg-white/10 transition-all"
      >
        Reset Filters
      </motion.button>
    </div>
  );
}
