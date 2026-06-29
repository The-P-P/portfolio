"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
  gradientBorder?: boolean;
}

export function GlassCard({
  children,
  className,
  hover = false,
  gradientBorder = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        "glass rounded-2xl p-6",
        hover && "glass-hover cursor-pointer",
        gradientBorder && "gradient-border",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
