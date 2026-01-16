import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("আপনার মেসেজ পেয়েছি! আমি শীঘ্রই আপনাকে কল দেব।");
  };

  return (
    <section id="contact" className="py-32 bg-brand-surface relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">সরাসরি কথা বলুন</h2>
            
            <p className="text-xl text-brand-muted mb-12 leading-relaxed">
              এমন একটি ওয়েবসাইট চান যা আসলেই আপনার উপকারে আসবে? নিচের ফর্মটি পূরণ করুন অথবা আমাকে সরাসরি কল দিন। আমি কোনো চ্যাটবট ব্যবহার করি না, আপনি সরাসরি আমার সাথেই কথা বলবেন।
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center border border-brand-border">
                  <Phone className="h-6 w-6 text-brand-accent" />
                </div>
                <div>
                  <p className="text-sm text-brand-muted uppercase font-bold tracking-wide mb-1">ফোন নম্বর</p>
                  <p className="text-2xl font-bold text-white">+৮৮০ ১৭১২ ৩৪৫ ৬৭৮</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center border border-brand-border">
                  <Mail className="h-6 w-6 text-brand-accent" />
                </div>
                <div>
                  <p className="text-sm text-brand-muted uppercase font-bold tracking-wide mb-1">ইমেইল</p>
                  <p className="text-2xl font-bold text-white">hello@khanagency.bd</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-brand-dark rounded-full flex items-center justify-center border border-brand-border">
                  <MapPin className="h-6 w-6 text-brand-accent" />
                </div>
                <div>
                  <p className="text-sm text-brand-muted uppercase font-bold tracking-wide mb-1">অফিস</p>
                  <p className="text-2xl font-bold text-white">বসুন্ধরা আ/এ, ঢাকা</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-brand-dark p-10 rounded-3xl border border-brand-border">
            <h3 className="text-2xl font-bold text-white mb-8">মেসেজ পাঠান</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-brand-muted mb-2">আপনার নাম</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-brand-surface border border-brand-border text-white px-5 py-4 rounded-xl focus:outline-none focus:border-brand-accent text-lg"
                    placeholder="আপনার নাম লিখুন"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-muted mb-2">মোবাইল নম্বর</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full bg-brand-surface border border-brand-border text-white px-5 py-4 rounded-xl focus:outline-none focus:border-brand-accent text-lg"
                    placeholder="০১৭১..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-muted mb-2">বাজেট কত?</label>
                <select 
                  className="w-full bg-brand-surface border border-brand-border text-white px-5 py-4 rounded-xl focus:outline-none focus:border-brand-accent text-lg"
                >
                  <option>১৫,০০০ - ৩০,০০০ টাকা</option>
                  <option>৩০,০০০ - ৮০,০০০ টাকা</option>
                  <option>৮০,০০০+ টাকা</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-muted mb-2">কি ধরনের ওয়েবসাইট লাগবে?</label>
                <textarea 
                  rows={4}
                  className="w-full bg-brand-surface border border-brand-border text-white px-5 py-4 rounded-xl focus:outline-none focus:border-brand-accent text-lg"
                  placeholder="যেমন: আমার গার্মেন্টসের জন্য একটি ওয়েবসাইট দরকার..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-brand-accent text-brand-dark font-bold text-xl py-5 rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-3"
              >
                মেসেজ পাঠান <Send className="h-5 w-5" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;