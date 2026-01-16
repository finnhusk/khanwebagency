import React from 'react';
import { ServiceItem } from '../types';
import TechIcon from './TechIcon';
import { motion } from 'framer-motion';

const services: ServiceItem[] = [
  {
    id: 1,
    title: "গার্মেন্টস ও ফ্যাক্টরি",
    niche: "Manufacturing",
    description: "বিদেশি বায়ারদের দেখানোর জন্য আপনার ফ্যাক্টরির প্রোফাইল এবং মেশিনারিজের বিস্তারিত।",
    icon: null as any // Using procedural icon instead
  },
  {
    id: 2,
    title: "রেস্টুরেন্ট ওয়েবসাইট",
    niche: "Hospitality",
    description: "অনলাইন মেনু এবং টেবিল বুকিং সিস্টেম। কাস্টমারকে আকৃষ্ট করার সেরা মাধ্যম।",
    icon: null as any
  },
  {
    id: 3,
    title: "অনলাইন দোকান (E-com)",
    niche: "Retail",
    description: "ফেসবুকের বাইরে নিজের ওয়েবসাইটে প্রোডাক্ট বিক্রি করুন। স্টক এবং অর্ডার ম্যানেজমেন্ট সহজ।",
    icon: null as any
  },
  {
    id: 4,
    title: "কোম্পানি প্রোফাইল",
    niche: "Corporate",
    description: "ল ফার্ম, এজেন্সি এবং কনসালটেন্সি ফার্মের জন্য প্রফেশনাল এবং ট্রাস্টেড ডিজাইন।",
    icon: null as any
  },
  {
    id: 5,
    title: "লজিস্টিকস ও ট্রান্সপোর্ট",
    niche: "Transport",
    description: "আপনার ট্রান্সপোর্ট ফ্লিট এবং সার্ভিস এরিয়া কাস্টমারদের ম্যাপে দেখান।",
    icon: null as any
  },
  {
    id: 6,
    title: "ল্যান্ডিং পেজ",
    niche: "Marketing",
    description: "একটি নির্দিষ্ট প্রোডাক্ট বা অফার বিক্রি করার জন্য এক পেজের ওয়েবসাইট।",
    icon: null as any
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-brand-surface relative overflow-hidden">
      
      {/* Background Marquee */}
      <div className="absolute inset-0 pointer-events-none opacity-5 flex items-center justify-center overflow-hidden">
         <motion.div 
            className="whitespace-nowrap font-bold text-[20vh] text-white leading-none origin-center -rotate-90 select-none"
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
         >
            STRATEGY • DESIGN • CODE • DEPLOY • SCALE • STRATEGY • DESIGN • CODE • DEPLOY • SCALE
         </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">আমি কি কি বানাই?</h2>
          <p className="text-xl text-brand-muted max-w-2xl font-light">
            আমি এমন সব টুলস বা ওয়েবসাইট বানাই যা আপনার ব্যবসার ইনকাম বাড়াতে সাহায্য করবে। সহজ হিসাব।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border/30">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-surface/80 backdrop-blur-md p-10 hover:bg-brand-dark transition-colors group relative overflow-hidden"
            >
              {/* Noise Overlay on Card */}
              <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>

              <div className="mb-8">
                <TechIcon type={index + 1} />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors">{service.title}</h3>
              <p className="text-lg text-brand-muted leading-relaxed font-light group-hover:text-white transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;