"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export type RevealVariant = "up" | "down" | "left" | "right" | "stamp" | "sticker" | "pop" | "none";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  rotate?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  rotate = -2.5,
}: ScrollRevealProps) {
  const getInitialState = () => {
    switch (variant) {
      case "up":
        return { opacity: 0, y: 22 };
      case "down":
        return { opacity: 0, y: -22 };
      case "left":
        return { opacity: 0, x: -24 };
      case "right":
        return { opacity: 0, x: 24 };
      case "stamp":
        return { opacity: 0, scale: 0.96, y: 12 };
      case "sticker":
        return { opacity: 0, scale: 0.88, rotate };
      case "pop":
        return { opacity: 0, scale: 0.9 };
      case "none":
        return { opacity: 0 };
    }
  };

  const getAnimateState = () => {
    switch (variant) {
      case "sticker":
        return { opacity: 1, scale: 1, rotate: 0 };
      case "stamp":
        return { opacity: 1, scale: 1, y: 0 };
      default:
        return { opacity: 1, x: 0, y: 0, scale: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitialState()}
      whileInView={getAnimateState()}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: variant === "stamp" ? 0.4 : variant === "sticker" ? 0.35 : 0.45,
        delay,
        ease: [0.25, 1, 0.5, 1], // snappy out-cubic
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.08,
}: {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  variant?: "up" | "left" | "right" | "pop" | "stamp";
}) {
  const getHiddenVariant = () => {
    switch (variant) {
      case "left":
        return { opacity: 0, x: -22, y: 0 };
      case "right":
        return { opacity: 0, x: 22, y: 0 };
      case "pop":
        return { opacity: 0, scale: 0.88 };
      case "stamp":
        return { opacity: 0, scale: 0.95, y: 12 };
      default:
        return { opacity: 0, y: 22 };
    }
  };

  const getShowVariant = () => {
    switch (variant) {
      case "pop":
        return { opacity: 1, scale: 1 };
      case "stamp":
        return { opacity: 1, scale: 1, y: 0 };
      default:
        return { opacity: 1, x: 0, y: 0 };
    }
  };

  return (
    <motion.div
      variants={{
        hidden: getHiddenVariant(),
        show: {
          ...getShowVariant(),
          transition: {
            duration: variant === "pop" ? 0.3 : 0.4,
            ease: [0.25, 1, 0.5, 1],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
