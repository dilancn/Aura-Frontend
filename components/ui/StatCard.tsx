"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ReactNode } from "react";

interface StatCardProps {
  value: string;
  label: string;
  icon?: ReactNode;
  delay?: number;
}

export default function StatCard({ value, label, icon, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState("0");

  // Extract number from value (e.g., "500+" -> 500, "99%" -> 99, "24/7" -> "24/7")
  const extractNumber = (val: string): number | null => {
    const match = val.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : null;
  };

  const getSuffix = (val: string): string => {
    if (val.includes("%")) return "%";
    if (val.includes("+")) return "+";
    return "";
  };

  // Check if value is like "24/7" (non-countable)
  const isSpecialValue = value.includes("/") && !value.includes("%") && !value.includes("+");
  
  const targetNumber = extractNumber(value);
  const suffix = getSuffix(value);

  useEffect(() => {
    if (isInView) {
      if (isSpecialValue) {
        // For special values like "24/7", display with delay for highlight effect
        setTimeout(() => {
          setDisplayValue(value);
        }, delay * 1000 + 200);
      } else if (targetNumber !== null) {
        // For numeric values, animate counting - faster animation
        const duration = 800; // 0.8 seconds - much faster
        const steps = 40;
        const increment = targetNumber / steps;
        const stepDuration = duration / steps;
        let current = 0;
        let step = 0;

        // Start counting after delay
        const startDelay = delay * 1000;
        const timer = setTimeout(() => {
          const countTimer = setInterval(() => {
            step++;
            current = Math.min(increment * step, targetNumber);
            setDisplayValue(Math.floor(current) + suffix);
            
            if (step >= steps) {
              setDisplayValue(value); // Ensure final value is exact
              clearInterval(countTimer);
            }
          }, stepDuration);

          return () => clearInterval(countTimer);
        }, startDelay);

        return () => clearTimeout(timer);
      } else {
        // Fallback for any other format
        setDisplayValue(value);
      }
    }
  }, [isInView, targetNumber, suffix, value, isSpecialValue, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -5, scale: 1.05 }}
      className="glassmorphism rounded-2xl p-6 backdrop-blur-xl bg-white/5 border-white/10 hover:border-primary/50 transition-all duration-300 text-center relative overflow-hidden"
    >
      {icon && <div className="text-4xl mb-3">{icon}</div>}
      <motion.div
        key={displayValue}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-4xl md:text-5xl font-bold text-gradient mb-2 relative z-10"
      >
        {displayValue}
      </motion.div>
      {/* Highlight effect when value appears - for all stats including 24/7 */}
      {isInView && displayValue !== "0" && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 2, 2.5], opacity: [0, 0.5, 0] }}
          transition={{ 
            duration: 1, 
            delay: isSpecialValue ? delay + 0.2 : delay + 0.1,
            times: [0, 0.3, 1]
          }}
          className="absolute inset-0 bg-primary/40 rounded-full blur-2xl pointer-events-none z-0"
        />
      )}
      <div className="text-sm text-gray-400 uppercase tracking-wide">
        {label}
      </div>
    </motion.div>
  );
}
