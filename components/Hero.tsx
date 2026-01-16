import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';
import ChaosShape from './ChaosShape';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-transparent pt-24 pb-20">
      
      <ChaosShape />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Main Typography */}
          <div className="w-full lg:w-3/5">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 bg-brand-surface/50 border border-brand-border/50 px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                <span className="text-brand-text font-bold text-sm tracking-wide">
                  ঢাকা, বাংলাদেশ
                </span>
              </div>
              
              <h1 className="text-6xl md:text-8xl font-bold text-white leading-[1.1] tracking-tight mb-8">
                আপনার ব্যবসার জন্য <br />
                <span className="text-brand-accent">প্রফেশনাল ওয়েবসাইট</span>
              </h1>

              <p className="text-xl md:text-2xl text-brand-muted max-w-2xl leading-relaxed mb-12 font-light">
                কোনো জটিল কথা নয়। আমি গার্মেন্টস, রেস্টুরেন্ট এবং কর্পোরেট ব্যবসার জন্য এমন ওয়েবসাইট বানাই যা আপনার <span className="text-white font-medium">সেলস এবং কাস্টমার বাড়াবে।</span>
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-6">
                <Magnetic>
                    <a 
                    href="#contact"
                    className="px-10 py-5 bg-brand-accent text-brand-dark text-lg font-bold rounded-lg hover:bg-white transition-colors flex items-center gap-3 shadow-[0_0_20px_rgba(234,179,8,0.3)]"
                    >
                    সরাসরি কথা বলুন <ArrowRight className="h-6 w-6" />
                    </a>
                </Magnetic>
                
                <Magnetic>
                    <a href="#portfolio" className="px-10 py-5 border border-brand-border bg-brand-surface/30 backdrop-blur-sm text-white text-lg font-bold rounded-lg hover:border-brand-accent hover:text-brand-accent transition-colors block">
                    আমার কাজ দেখুন
                    </a>
                </Magnetic>
              </div>
            </motion.div>
          </div>

          {/* Liquid Image */}
          <div className="w-full lg:w-2/5 perspective-1000">
             <motion.div
               initial={{ opacity: 0, rotateY: 15 }}
               animate={{ opacity: 1, rotateY: 0 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="relative"
               whileHover={{ scale: 1.02, rotateY: 5 }}
             >
                <div className="aspect-[4/5] rounded-none border border-brand-border p-2 bg-brand-surface/50 backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-accent/10 z-10 group-hover:opacity-0 transition-opacity"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop" 
                    alt="Cybersecurity" 
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Tech Overlay Lines */}
                  <div className="absolute inset-0 border border-brand-accent/20 m-4 pointer-events-none"></div>
                  <div className="absolute bottom-8 right-8 font-mono text-xs text-brand-accent tracking-widest">FIG. 01</div>
                </div>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;