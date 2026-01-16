import React from 'react';
import { User, CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-brand-dark border-t border-brand-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          <div className="w-full lg:w-1/2">
             <div className="relative">
                <div className="absolute top-4 -left-4 w-full h-full border-2 border-brand-accent rounded-3xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop" 
                  alt="Khan working" 
                  className="relative z-10 w-full rounded-3xl grayscale hover:grayscale-0 transition-all duration-500"
                />
             </div>
          </div>

          <div className="w-full lg:w-1/2">
             <div className="bg-brand-surface inline-block px-4 py-2 rounded-full mb-6">
                <span className="text-brand-accent font-bold">একাই একশো (Solo Developer)</span>
             </div>
             
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
               কোনো এজেন্সি নয়। <br/> আমি নিজেই সব করি।
             </h2>
             
             <div className="text-xl text-brand-muted space-y-6 leading-relaxed">
               <p>
                 হ্যালো, আমি <span className="text-white font-bold">খান</span>। আপনি যখন কোনো বড় এজেন্সিকে কাজ দেন, তখন আপনি আসলে তাদের অফিসের ভাড়া এবং কর্মচারীদের বেতন দেন।
               </p>
               <p>
                 আর আমাকে কাজ দিলে, আপনি শুধু কোয়ালিটি কাজের জন্যই টাকা দিচ্ছেন।
               </p>
               <p>
                 আমি বাংলাদেশের বড় বড় সেক্টর যেমন গার্মেন্টস, এক্সপোর্ট এবং রিটেইল ব্যবসার জন্য ওয়েবসাইট বানিয়ে আসছি। আমি জানি এই মার্কেটে কি চলে আর কি চলে না। আমি আপনাকে শুধু একটা ওয়েবসাইট দিব না, আমি আপনাকে একটা ব্যবসায়িক সমাধান দিব।
               </p>
             </div>

             <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="flex items-center gap-4">
                 <div className="bg-brand-surface p-3 rounded-full">
                   <User className="h-6 w-6 text-brand-accent" />
                 </div>
                 <span className="text-lg font-bold text-white">সরাসরি যোগাযোগ</span>
               </div>
               <div className="flex items-center gap-4">
                 <div className="bg-brand-surface p-3 rounded-full">
                   <CheckCircle className="h-6 w-6 text-brand-accent" />
                 </div>
                 <span className="text-lg font-bold text-white">দ্রুত ডেলিভারি</span>
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;