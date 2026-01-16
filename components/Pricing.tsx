import React from 'react';
import { Check } from 'lucide-react';
import { PricingTier } from '../types';

const pricingTiers: PricingTier[] = [
  {
    id: 1,
    name: "স্টারটার প্যাকেজ",
    price: "১৫,০০০",
    description: "ছোট দোকান বা ব্যক্তিগত পোর্টফোলিওর জন্য সেরা।",
    features: ["১ পেজের ওয়েবসাইট", "কন্টাক্ট ফর্ম", "মোবাইল ফ্রেন্ডলি ডিজাইন", "৩ দিনে ডেলিভারি"]
  },
  {
    id: 2,
    name: "স্ট্যান্ডার্ড (জনপ্রিয়)",
    price: "৪৫,০০০",
    description: "বেশিরভাগ কোম্পানি এবং রেস্টুরেন্টের জন্য পারফেক্ট।",
    recommended: true,
    features: ["১০ পেজ পর্যন্ত", "গুগল ম্যাপ লোকেশন", "এডমিন প্যানেল ট্রেনিং", "বেসিক SEO সেটআপ", "৩ মাস ফ্রি সাপোর্ট"]
  },
  {
    id: 3,
    name: "প্রিমিয়াম / কাস্টম",
    price: "১,৫০,০০০+",
    description: "বড় ফ্যাক্টরি বা বড় ই-কমার্স ব্যবসার জন্য।",
    features: ["আনলিমিটেড পেজ", "অনলাইন পেমেন্ট গেটওয়ে", "ইনভেন্টরি বা স্টক সিস্টেম", "ডেডিকেটেড ম্যানেজার", "১ বছর সাপোর্ট"]
  }
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-32 bg-brand-cream text-brand-ink relative">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-ink mb-6">সিম্পল প্রাইসিং</h2>
          <p className="text-xl text-gray-600 font-light">কোনো গোপন চার্জ নেই। যা দেখবেন, তাই ফাইনাল।</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => (
            <div 
              key={tier.id} 
              className={`p-10 border-2 flex flex-col transition-transform hover:-translate-y-2 ${
                tier.recommended 
                  ? 'bg-brand-ink text-white border-brand-ink shadow-2xl scale-105' 
                  : 'bg-transparent border-brand-ink/10 hover:border-brand-ink'
              }`}
            >
              {tier.recommended && (
                 <div className="self-start bg-brand-accent text-brand-ink font-bold text-xs uppercase px-3 py-1 mb-4 rounded-sm">
                   সবচেয়ে জনপ্রিয়
                 </div>
              )}
              
              <div className="mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${tier.recommended ? 'text-white' : 'text-brand-ink'}`}>{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className={`text-4xl font-extrabold ${tier.recommended ? 'text-brand-accent' : 'text-brand-ink'}`}>৳{tier.price}</span>
                </div>
                <p className={`text-lg mt-4 font-light ${tier.recommended ? 'text-gray-400' : 'text-gray-600'}`}>{tier.description}</p>
              </div>

              <div className="flex-grow space-y-4 mb-10">
                {tier.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${tier.recommended ? 'bg-brand-accent/20' : 'bg-brand-ink/10'}`}>
                      <Check className={`h-3 w-3 ${tier.recommended ? 'text-brand-accent' : 'text-brand-ink'}`} />
                    </div>
                    <span className={`text-lg ${tier.recommended ? 'text-gray-200' : 'text-gray-800'}`}>{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href="#contact" 
                className={`w-full py-4 text-lg font-bold text-center transition-colors border-2 ${
                  tier.recommended
                    ? 'bg-brand-accent text-brand-dark border-brand-accent hover:bg-white'
                    : 'bg-transparent text-brand-ink border-brand-ink hover:bg-brand-ink hover:text-white'
                }`}
              >
                প্যাকেজটি নিন
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;