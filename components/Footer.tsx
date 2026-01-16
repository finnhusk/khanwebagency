import React from 'react';
import { Facebook, Linkedin, Instagram, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark border-t border-brand-border pt-20 pb-10 text-brand-muted">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16">
          <div className="flex flex-col space-y-6 mb-10 md:mb-0">
             <div className="flex items-center space-x-3">
                <img 
                  src="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=100&auto=format&fit=crop" 
                  alt="Khan Agency Logo" 
                  className="h-8 w-8 rounded-sm object-cover grayscale border border-brand-border"
                />
                <span className="text-xl font-bold text-white tracking-tight">খান<span className="text-brand-accent">.</span>এজেন্সি</span>
             </div>
             <p className="font-sans text-sm max-w-xs leading-relaxed">
               বাংলাদেশের ব্যবসার জন্য প্রফেশনাল ডিজিটাল সার্ভিস। বিশ্বমানের কোয়ালিটি, দেশি দামে।
             </p>
          </div>
          
          <div className="flex flex-col md:items-end space-y-6">
            <span className="text-sm uppercase tracking-widest text-brand-accent">সোশ্যাল মিডিয়া</span>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors"><Github className="h-5 w-5" /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-border pt-10 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="">&copy; {new Date().getFullYear()} খান ওয়েব এজেন্সি। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-brand-accent transition-colors">প্রাইভেসি পলিসি</a>
            <a href="#" className="hover:text-brand-accent transition-colors">শর্তাবলী</a>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-brand-border text-xs uppercase tracking-[0.2em]">ঢাকায় তৈরি ❤️ বাংলাদেশের জন্য</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;