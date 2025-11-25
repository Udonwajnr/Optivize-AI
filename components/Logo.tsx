import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  isDark?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-10 h-10", isDark = false }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="logoGradient" x1="0" y1="0" x2="40" y2="40">
            <stop offset="0%" stopColor="#43af61" />
            <stop offset="100%" stopColor="#a3e635" />
          </linearGradient>
          <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>

        {/* Background Squircle */}
        <motion.rect
          x="2" y="2" width="36" height="36" rx="10"
          fill="url(#logoGradient)"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ filter: 'drop-shadow(0px 4px 10px rgba(67, 175, 97, 0.3))' }}
        />

        {/* Stylized Spark/Star - Symbolizing Intelligence/AI */}
        <motion.path
          d="M20 8C20 8 22.5 16 28 20C22.5 24 20 32 20 32C20 32 17.5 24 12 20C17.5 16 20 8 20 8Z"
          fill="white"
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
        />

        {/* Central Core Dot - The "Eye" of the AI */}
        <motion.circle
          cx="20" cy="20" r="3"
          fill="url(#logoGradient)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
        />

        {/* Subtle Shine Reflection */}
        <path
          d="M28 8C28 8 24 8 20 12"
          stroke="white"
          strokeWidth="1.5"
          strokeOpacity="0.3"
          strokeLinecap="round"
        />
      </svg>
      
      {/* Enhanced Glow Effect */}
      <div className="absolute inset-0 bg-accent-400/20 blur-xl rounded-full -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};