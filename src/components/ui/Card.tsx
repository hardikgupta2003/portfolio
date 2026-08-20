import type { ReactNode, MouseEventHandler } from "react";
import { motion } from "framer-motion";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
  delay?: number;
}

export function Card({ children, className = "", onClick, delay = 0 }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`group relative rounded-3xl border border-md-outline-variant bg-md-surface-container-low p-6 shadow-[0_1px_0_0_rgba(255,255,255,0.02)_inset] transition-colors duration-300 hover:border-md-primary/40 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
