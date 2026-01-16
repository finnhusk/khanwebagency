import React, { useRef } from 'react';
import { PortfolioItem } from '../types';
import { ArrowUpRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "টেক্সস্টাইল ফেব্রিক্স",
    category: "গার্মেন্টস ফ্যাক্টরি",
    imageUrl: "https://images.unsplash.com/photo-1613854673678-773a4660bd2e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "দ্য ঢাকা গ্রাইন্ড",
    category: "রেস্টুরেন্ট",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "ডেনিম এক্সপোর্ট কোং",
    category: "ই-কমার্স",
    imageUrl: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=800&auto=format&fit=crop"
  },
];

const Portfolio: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-65%"]);

  return (
    <section id="portfolio" ref={targetRef} className="bg-brand-dark relative h-[300vh]">
      
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        <div className="absolute top-10 left-6 z-20">
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">আমার করা কাজ</h2>
             <p className="text-xl text-brand-muted font-light">রিয়েল বিজনেস। রিয়েল রেজাল্ট।</p>
        </div>

        <motion.div style={{ x }} className="flex gap-10 px-6 md:px-24">
          {portfolioItems.map((item) => (
            <div 
              key={item.id}
              className="group relative h-[60vh] w-[85vw] md:w-[60vw] flex-shrink-0 bg-brand-surface border border-brand-border p-4 md:p-8 flex flex-col justify-end overflow-hidden"
            >
              {/* Background Image with Parallax feel (static for now but looks nice) */}
              <div className="absolute inset-0">
                 <img 
                    src={item.imageUrl} 
                    alt={item.title} 
                    className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent"></div>
              </div>

              <div className="relative z-10">
                <span className="text-brand-accent font-bold text-lg mb-2 block tracking-widest uppercase">{item.category}</span>
                <h3 className="text-4xl md:text-6xl font-bold text-white mb-4">{item.title}</h3>
                <div className="w-16 h-1 bg-brand-accent mb-6"></div>
                
                <div className="flex justify-between items-end">
                    <p className="text-lg text-brand-muted max-w-md font-light hidden md:block">
                    ডিজিটাল সিস্টেম নতুন করে সাজানো হয়েছে। ইনভেন্টরি সহজ এবং সেলস বৃদ্ধি।
                    </p>
                    <button className="bg-white text-brand-dark px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-brand-accent transition-colors">
                        দেখুন <ArrowUpRight className="h-5 w-5" />
                    </button>
                </div>
              </div>
            </div>
          ))}
          {/* CTA Card at the end */}
           <div className="h-[60vh] w-[85vw] md:w-[40vw] flex-shrink-0 bg-brand-accent flex flex-col justify-center items-center p-10 text-center">
              <h3 className="text-4xl font-bold text-brand-dark mb-6">আপনার প্রজেক্ট শুরু করুন</h3>
              <a href="#contact" className="px-8 py-4 bg-brand-dark text-white text-xl font-bold rounded-lg hover:scale-105 transition-transform">
                  এখনই কথা বলুন
              </a>
           </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;