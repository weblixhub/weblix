import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

// --- SEO OPTIMIZED FAQ DATA ---
const faqs = [
  {
    id: 1,
    question: "Is the 400 AED website package real? What's included?",
    answer: "Yes, absolutely. Our 'Rapid Launch' package is designed for Dubai startups who need a professional presence fast. It includes a high-speed One-Page Website, Mobile Responsiveness, WhatsApp Integration, and Basic SEO setup. No hidden fees. It's the best value in the UAE market."
  },
  {
    id: 2,
    question: "Why choose Custom Code (React/Next.js) over WordPress?",
    answer: "Speed and Ranking. WordPress relies on heavy plugins that slow down your site and hurt your Google Ranking. We use React & Next.js (the same tech as Netflix and TikTok) to build sites that load instantly, are unhackable, and rank higher on SEO."
  },
  {
    id: 3,
    question: "Can you set up UAE Payment Gateways for E-commerce?",
    answer: "Yes. Whether you use Shopify or a Custom Store, we integrate all major local gateways including Stripe, Telr, Tabby (Buy Now Pay Later), and Tamara. We ensure your checkout process is secure and compliant with UAE regulations."
  },
  {
    id: 4,
    question: "How long does it take to launch my project?",
    answer: "Our speed is our signature. The 400 AED Budget Package is ready in 48 hours. Custom Cinematic Websites typically take 7-14 days depending on complexity. We provide a strict timeline before we start—and we never miss a deadline."
  },
  {
    id: 5,
    question: "Do you provide Arabic/English (Bilingual) websites?",
    answer: "Yes. Operating in Dubai means catering to everyone. We build fully mirrored RTL (Right-to-Left) Arabic versions of your site, ensuring the design looks perfect in both languages, which is crucial for government and local clients."
  },
  {
    id: 6,
    question: "What is included in the 350 AED Marketing Offer?",
    answer: "This is a starter boost for new brands. It includes Professional Logo Design, Social Media Posters/Banners, and the setup of your Ad Accounts (Meta/TikTok). It's designed to get you 'Market-Ready' instantly."
  }
];

// --- ACCORDION ITEM COMPONENT ---
const FAQItem = ({ faq, isOpen, onClick }: { faq: typeof faqs[0], isOpen: boolean, onClick: () => void }) => {
  return (
    <motion.div 
      initial={false}
      className={`border-b border-white/10 overflow-hidden transition-colors duration-300 ${isOpen ? 'bg-white/[0.02]' : 'bg-transparent'}`}
    >
      <button 
        onClick={onClick}
        className="w-full py-6 px-4 md:px-8 flex items-center justify-between text-left group focus:outline-none"
      >
        <span className={`text-lg md:text-xl font-medium transition-colors duration-300 ${isOpen ? 'text-blue-400' : 'text-white group-hover:text-blue-200'}`}>
          {faq.question}
        </span>
        <div className={`p-2 rounded-full border transition-all duration-300 ${isOpen ? 'bg-blue-600 border-blue-600 rotate-180' : 'border-white/20 text-gray-400 group-hover:border-white group-hover:text-white'}`}>
           {isOpen ? <Minus size={16} className="text-white" /> : <Plus size={16} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-4 md:px-8 pb-8">
              <p className="text-gray-400 leading-relaxed text-base md:text-lg border-l-2 border-blue-500/30 pl-4">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  return (
    <section className="relative py-24 bg-[#050505] text-white" id="faq">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
            <HelpCircle size={14} /> Knowledge Base
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Common <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Questions.</span>
          </h2>
          <p className="text-gray-400">
            Everything you need to know about our pricing, process, and tech stack.
          </p>
        </div>

        {/* FAQ List */}
        <div className="border-t border-white/10">
          {faqs.map((faq, index) => (
            <FAQItem 
               faq={faq} 
              isOpen={openIndex === index} 
              onClick={() => setOpenIndex(openIndex === index ? null : index)} 
            />
          ))}
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-16 text-center">
            <p className="text-gray-500 mb-4">Still have questions?</p>
            <button className="text-white border-b border-blue-500 hover:text-blue-400 transition-colors pb-0.5">
                Chat with us on WhatsApp
            </button>
        </div>

      </div>
    </section>
  );
};