import React from 'react';

const LivingBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Base Dark Background */}
      <div className="absolute inset-0 bg-brand-dark"></div>
      
      {/* Grid Layer using Tailwind Utility */}
      <div 
        className="absolute inset-0 opacity-20 bg-grid-pattern bg-[length:50px_50px]"
      ></div>

      {/* Radial Gradient Mask (Vignette) - Makes the center clearer and edges darker */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at center, transparent 0%, #050505 100%)',
          opacity: 0.8
        }}
      ></div>
    </div>
  );
};

export default LivingBackground;