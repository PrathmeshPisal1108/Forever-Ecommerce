import React from "react";
import { motion } from "motion/react";

/**
 * Subtle Motion wrapper for product cards and interactive panels.
 * Uses GPU-composited transform only and preserves existing card styling.
 */
const ProductCardMotion = ({ children, className = "" }) => (
  <motion.div
    whileHover={{ y: -4 }}
    whileTap={{ scale: 0.985 }}
    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    className={`h-full ${className}`}
  >
    {children}
  </motion.div>
);

export default ProductCardMotion;
