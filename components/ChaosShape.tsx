import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ChaosShape: React.FC = () => {
  const [exploded, setExploded] = useState(false);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-20 overflow-hidden">
      <motion.div
        className="w-96 h-96 relative cursor-pointer pointer-events-auto"
        onClick={() => setExploded(!exploded)}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        {/* Central Core */}
        <motion.div 
            className="absolute top-1/2 left-1/2 w-40 h-40 border border-brand-accent/30"
            style={{ x: '-50%', y: '-50%' }}
            animate={exploded ? { scale: 0.5, rotate: -45 } : { scale: 1, rotate: 0 }}
        />
        
        {/* Floating Rings */}
        {[...Array(3)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute top-1/2 left-1/2 border border-brand-text/10 rounded-full"
                style={{ x: '-50%', y: '-50%', width: 300 + i * 50, height: 300 + i * 50 }}
                animate={exploded ? { scale: 1.5, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
            />
        ))}

        {/* Orbiting Elements */}
        <motion.div 
            className="absolute top-0 left-1/2 w-4 h-4 bg-brand-accent rounded-full"
            animate={exploded ? { y: -100, opacity: 0 } : { y: 0, opacity: 1 }}
        />
        <motion.div 
            className="absolute bottom-0 left-1/2 w-4 h-4 bg-brand-accent rounded-full"
            animate={exploded ? { y: 100, opacity: 0 } : { y: 0, opacity: 1 }}
        />
      </motion.div>
    </div>
  );
};

export default ChaosShape;