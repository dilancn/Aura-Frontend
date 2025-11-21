"use client";

import { motion } from "framer-motion";
import { ReactNode, memo } from "react";

interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "word" | "letter" | "fade";
}

export default memo(function AnimatedText({
  children,
  className = "",
  delay = 0,
  variant = "word",
}: AnimatedTextProps) {
  // Handle ReactNode children - if it's not a string, just render it with fade animation
  if (variant === "fade" || typeof children !== "string") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  // If children is a string, split it by words/letters
  const text = children;

  if (variant === "letter") {
    const letters = text.split("");
    return (
      <motion.span className={className}>
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: delay + index * 0.03,
            }}
            className="inline-block"
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </motion.span>
    );
  }

  // Default: word animation
  const words = text.split(" ");
  return (
    <motion.span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.1,
          }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
});


