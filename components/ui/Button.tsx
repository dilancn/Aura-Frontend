"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { ReactNode, memo } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export default memo(function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black";

  const variants = {
    primary:
      "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/50 focus:ring-primary",
    secondary:
      "bg-secondary text-white hover:bg-secondary/80 focus:ring-secondary",
    outline:
      "border-2 border-primary text-primary hover:bg-primary/10 focus:ring-primary",
    ghost:
      "text-gray-300 hover:text-primary hover:bg-white/5 focus:ring-primary",
    gradient:
      "bg-transparent hover:bg-gradient-to-r hover:from-primary hover:to-secondary text-white font-medium border border-transparent relative group overflow-hidden focus:ring-primary",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm md:px-4 md:py-2",
    md: "px-4 py-2 text-sm md:px-6 md:py-3 md:text-base",
    lg: "px-5 py-2.5 text-base md:px-8 md:py-4 md:text-lg",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      suppressHydrationWarning
      {...props}
    >
      {variant === "gradient" && (
        <>
          <div className="absolute inset-0 rounded-lg p-[1px] bg-gradient-to-r from-primary to-secondary -z-10" />
          <div className="absolute inset-[1px] bg-black rounded-lg -z-10 group-hover:bg-transparent transition-colors duration-300" />
        </>
      )}
      <span className={variant === "gradient" ? "relative z-10" : ""}>{children}</span>
    </motion.button>
  );
});


