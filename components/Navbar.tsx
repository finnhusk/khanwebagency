import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'সার্ভিস', href: '#services' },
    { name: 'প্রজেক্ট', href: '#portfolio' },
    { name: 'খরচ/প্যাকেজ', href: '#pricing' },
    { name: 'আমার সম্পর্কে', href: '#about' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-brand-dark/90 backdrop-blur-md border-b border-brand-border py-4">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3">
           <div className="w-10 h-10 bg-brand-accent rounded-lg flex items-center justify-center">
             <span className="font-bold text-brand-dark text-xl">খ</span>
           </div>
          <span className="text-2xl font-bold text-white">
            খান এজেন্সি
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-brand-muted hover:text-brand-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2 bg-white text-brand-dark text-lg font-bold rounded-lg hover:bg-brand-accent transition-colors"
          >
            কথা বলুন
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-dark border-b border-brand-border shadow-2xl">
          <div className="flex flex-col p-6 gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xl font-bold text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
             <a 
                href="#contact" 
                className="text-xl font-bold text-brand-accent"
                onClick={() => setIsOpen(false)}
              >
                যোগাযোগ করুন
              </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;