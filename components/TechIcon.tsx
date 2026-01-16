import React from 'react';
import { motion } from 'framer-motion';

interface TechIconProps {
  type: number;
}

const TechIcon: React.FC<TechIconProps> = ({ type }) => {
  const variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { 
      pathLength: 1, 
      opacity: 1,
      transition: { duration: 1, ease: "easeInOut" }
    }
  };

  // Generate different abstract paths based on "type" (1-6)
  const renderPaths = () => {
    switch (type) {
      case 1: // Manufacturing / Structure
        return (
          <>
            <motion.rect x="10" y="10" width="40" height="40" stroke="currentColor" fill="none" variants={variants} />
            <motion.line x1="10" y1="30" x2="50" y2="30" stroke="currentColor" variants={variants} />
            <motion.line x1="30" y1="10" x2="30" y2="50" stroke="currentColor" variants={variants} />
            <motion.circle cx="30" cy="30" r="10" stroke="currentColor" fill="none" variants={variants} />
          </>
        );
      case 2: // Hospitality / Flow
        return (
          <>
             <motion.path d="M10 50 C 20 20, 40 20, 50 50" stroke="currentColor" fill="none" variants={variants} />
             <motion.path d="M10 30 C 20 0, 40 0, 50 30" stroke="currentColor" fill="none" variants={variants} />
             <motion.circle cx="30" cy="40" r="4" fill="currentColor" variants={variants} />
          </>
        );
      case 3: // E-com / Box
        return (
            <>
              <motion.path d="M10 20 L 30 10 L 50 20 L 30 30 Z" stroke="currentColor" fill="none" variants={variants} />
              <motion.path d="M10 20 L 10 40 L 30 50 L 50 40 L 50 20" stroke="currentColor" fill="none" variants={variants} />
              <motion.line x1="30" y1="50" x2="30" y2="30" stroke="currentColor" variants={variants} />
            </>
        );
      case 4: // Corporate / Hexagon
        return (
            <>
              <motion.path d="M30 10 L 50 20 L 50 40 L 30 50 L 10 40 L 10 20 Z" stroke="currentColor" fill="none" variants={variants} />
              <motion.circle cx="30" cy="30" r="8" stroke="currentColor" fill="none" variants={variants} />
            </>
        );
      case 5: // Logistics / Path
        return (
            <>
               <motion.circle cx="15" cy="15" r="5" stroke="currentColor" fill="none" variants={variants} />
               <motion.circle cx="45" cy="45" r="5" fill="currentColor" variants={variants} />
               <motion.path d="M20 20 L 30 30 L 40 40" stroke="currentColor" strokeDasharray="4 2" variants={variants} />
               <motion.rect x="35" y="10" width="10" height="10" stroke="currentColor" fill="none" variants={variants} />
            </>
        );
      case 6: // Marketing / Target
        return (
            <>
               <motion.circle cx="30" cy="30" r="20" stroke="currentColor" fill="none" variants={variants} />
               <motion.circle cx="30" cy="30" r="12" stroke="currentColor" fill="none" strokeDasharray="4 2" variants={variants} />
               <motion.line x1="30" y1="10" x2="30" y2="50" stroke="currentColor" variants={variants} />
               <motion.line x1="10" y1="30" x2="50" y2="30" stroke="currentColor" variants={variants} />
            </>
        );
      default:
        return <motion.rect x="10" y="10" width="40" height="40" stroke="currentColor" fill="none" variants={variants} />;
    }
  };

  return (
    <motion.svg 
      width="60" 
      height="60" 
      viewBox="0 0 60 60" 
      strokeWidth="2"
      className="text-brand-accent"
      initial="hidden"
      whileHover="visible"
      whileInView="visible" // Auto animate when seen
    >
      {renderPaths()}
    </motion.svg>
  );
};

export default TechIcon;