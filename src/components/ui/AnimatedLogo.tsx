"use client";

import { motion } from "framer-motion";

export function AnimatedLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_0_10px_rgba(214,179,106,0.3)]"
      >
        <defs>
          <linearGradient id="emeraldGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F3D34" />
            <stop offset="50%" stopColor="#2BAA7A" />
            <stop offset="100%" stopColor="#D6B36A" />
          </linearGradient>

          {/* This gradient moves back and forth to create a shimmer effect */}
          <linearGradient id="shimmerGradient" x1="-100%" y1="-100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="rgba(255, 255, 255, 0.4)" />
            <stop offset="100%" stopColor="transparent" />
            <animate
              attributeName="x1"
              values="-100%; 200%; -100%"
              dur="6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="x2"
              values="0%; 300%; 0%"
              dur="6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="y1"
              values="-100%; 200%; -100%"
              dur="6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="y2"
              values="0%; 300%; 0%"
              dur="6s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        {/* Thick, structured geometric diagonal (Bottom-Left to Top-Right) */}
        <motion.path
          d="M20 80 L35 80 L80 20 L65 20 Z"
          fill="url(#emeraldGoldGradient)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* Shimmer overlay for thick diagonal */}
        <path d="M20 80 L35 80 L80 20 L65 20 Z" fill="url(#shimmerGradient)" />

        {/* Thin, elegant asymmetrical diagonal (Top-Left to Bottom-Right) */}
        <motion.path
          d="M25 20 L35 20 L75 80 L65 80 Z"
          fill="rgba(245, 241, 232, 0.9)" /* Frost White */
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
        />

        {/* Shimmer overlay for thin diagonal */}
        <path d="M25 20 L35 20 L75 80 L65 80 Z" fill="url(#shimmerGradient)" />

        {/* Center glowing crystal point */}
        <motion.circle
          cx="50"
          cy="50"
          r="4"
          fill="#D6B36A" /* Premium Gold */
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ 
            scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" },
            default: { duration: 1, delay: 1.5 }
          }}
        />
      </svg>
    </div>
  );
}
