"use client";
import { useRef, useCallback, useState, type ReactNode, type MouseEvent } from "react";
import { motion, useSpring, useTransform } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  magneticStrength?: number; // Max displacement in px (default 6)
  as?: "button" | "div" | "span";
  onClick?: () => void;
  style?: React.CSSProperties;
}

/**
 * MagneticButton
 *
 * A premium magnetic interaction wrapper that makes elements
 * subtly move toward the cursor with spring-like elastic motion.
 * Uses direct DOM manipulation — zero React re-renders on mouse move.
 */
export function MagneticButton({
  children,
  className = "",
  magneticStrength = 6,
  onClick,
  style,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Use framer-motion springs for fluid, cinematic movement
  const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate displacement (clamped to magneticStrength)
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      x.set(deltaX * magneticStrength);
      y.set(deltaY * magneticStrength);
    },
    [magneticStrength, x, y]
  );

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }, [x, y]);

  // Parallax for inner content
  const contentX = useTransform(x, (val) => val * 0.4);
  const contentY = useTransform(y, (val) => val * 0.4);

  return (
    <motion.div
      ref={ref}
      className={`relative cursor-pointer select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        ...style,
        x,
        y,
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <motion.div style={{ x: contentX, y: contentY }} className="w-full h-full relative z-10">
        {children}
      </motion.div>
    </motion.div>
  );
}
