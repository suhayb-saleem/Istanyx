"use client";

import { motion, type Variants } from "framer-motion";
import { useMemo } from "react";

/**
 * RevealText
 *
 * Cinematic text reveal component with blur-to-focus,
 * staggered word interpolation, and subtle kinetic movement.
 */

interface RevealTextProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  delay?: number;
  duration?: number;
  staggerDelay?: number;
  once?: boolean;
  // Whether to split by words or by lines
  splitBy?: "words" | "characters";
  // Enable gradient shimmer after reveal
  shimmer?: boolean;
}

export function RevealText({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
  duration = 0.8,
  staggerDelay = 0.04,
  once = true,
  splitBy = "words",
  shimmer = false,
}: RevealTextProps) {
  const units = useMemo(() => {
    if (splitBy === "characters") {
      return children.split("");
    }
    return children.split(" ");
  }, [children, splitBy]);

  const wordVariants: Variants = useMemo(
    () => ({
      hidden: {
        opacity: 0,
        y: 12,
        filter: "blur(8px)",
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration,
          ease: [0.22, 1, 0.36, 1],
        },
      },
    }),
    [duration]
  );

  const customContainerVariants: Variants = useMemo(
    () => ({
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay,
          delayChildren: delay,
        },
      },
    }),
    [staggerDelay, delay]
  );

  return (
    <Tag className={`${className} ${shimmer ? "reveal-text-shimmer" : ""}`}>
      <motion.span
        className="inline"
        variants={customContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, margin: "-80px" }}
        style={{ display: "inline" }}
      >
        {units.map((unit, i) => (
          <motion.span
            key={`${unit}-${i}`}
            variants={wordVariants}
            className="inline-block"
            style={{
              willChange: "transform, opacity, filter",
              marginRight: splitBy === "words" ? "0.3em" : undefined,
            }}
          >
            {unit}
            {splitBy === "characters" && unit === " " ? "\u00A0" : ""}
          </motion.span>
        ))}
      </motion.span>

      {shimmer && (
        <motion.span
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0, x: "-100%" }}
          whileInView={{ opacity: [0, 0.3, 0], x: "100%" }}
          viewport={{ once }}
          transition={{ delay: delay + units.length * staggerDelay + duration * 0.5, duration: 1.2, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(214, 179, 106, 0.15), transparent)",
            mixBlendMode: "overlay",
          }}
        />
      )}
    </Tag>
  );
}

/**
 * RevealLine
 *
 * Simpler variant that reveals a single block element with blur-to-focus.
 */
export function RevealLine({
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-60px" }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ willChange: "transform, opacity, filter" }}
    >
      {children}
    </motion.div>
  );
}
