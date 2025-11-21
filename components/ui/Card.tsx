"use client";

import { motion } from "framer-motion";
import { ReactNode, memo } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}

export default memo(function Card({
  children,
  className,
  hover = true,
  delay = 0,
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
      className={cn(
        "glassmorphism rounded-2xl p-8 transition-all duration-300 backdrop-blur-xl bg-white/5 border-white/10",
        hover && "hover:shadow-2xl hover:shadow-primary/30 hover:border-primary/50 hover:bg-white/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
});


