import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, Loader2, ArrowRight, MessageCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

// --- Sub-Component: Floating Input ---
interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  isTextArea?: boolean;
}

const FloatingInput: React.FC<FloatingInputProps> = ({ label, isTextArea, value, ...props }) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.toString().length > 0;

  return (
    <div className="relative pt-6 mb-6 group">
      {/* Input / Textarea */}
      {isTextArea ? (
        <textarea
          {...props as any}
          className="w-full bg-transparent border-b border-white/10 py-3 text-lg text-white focus:outline-none resize-none min-h-[100px] font-light"
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          value={value}
        />
      ) : (
        <input
          {...props}
          className="w-full bg-transparent border-b border-white/10 py-3 text-lg text-white focus:outline-none font-light"
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          value={value}
        />
      )}

      {/* Floating Label */}
      <label
        className={`absolute left-0 pointer-events-none transition-all duration-300 ease-out ${
          isFocused || hasValue
            ? 'top-0 text-xs text-blue-400 font-bold tracking-widest uppercase'
            : 'top-9 text-gray-500 text-lg font-light'
        }`}
      >
        {label}
      </label>

      {/* Animated Bottom Border */}
      <motion.div
        className="absolute bottom-0 left-0 h-[1px] bg-blue-500"
        initial={{ width: "0%" }}
        animate={{ width: isFocused ? "100%" : "0%" }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
};

// --- Main Component ---
export const Contact: React.FC = () => {
  // 1. Fixed: Added 'phone' to initial state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '', 
    project: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);
  
  // Replace with your actual agency email
  const email = "weblixhub@gmail.com";
  const formRef = useRef<HTMLFormElement>(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // WhatsApp Handler
  const openWhatsApp = () => {
    // Replace with your number (No + or spaces, e.g., 971500000000)
    const phoneNumber = "+966 57 878 9448"; 
    const message = "Hi Weblix, I'm interested in starting a project.";
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    if (!formRef.current) return;

    const serviceId = "service_ea5s7eb";
    const templateId = "template_jlqvfqg";
    const publicKey = "gKWshdnSDmqyq0qxT";

    try {
      const request = await emailjs.sendForm(serviceId, templateId, formRef.current, {
        publicKey: publicKey
      });

      if (request.status === 200 && request.text === "OK") {
        setStatus('success');
        setFormState({ name: '', email: '', phone: '', project: '', message: '' });
        formRef.current.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return (
    <section className="relative py-24 md:py-32 px-4 md:px-6 bg-black text-white overflow-hidden" id="contact">
      
      {/* Background Noise & Glow */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start relative z-10">

        {/* Left Column: Info */}
        <div className="relative pt-10">
          {/* Mock Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"/> Contact
          </div>

          <div className="space-y-4 mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
              Ready to <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Scale Up?</span>
            </h2>
            <p className="text-gray-400 text-lg font-light max-w-md leading-relaxed">
              Fill out the form or click the email below to copy it. We usually respond within 2 hours.
            </p>
          </div>

          {/* Interactive Email */}
          <div 
            className="relative group cursor-pointer inline-block select-none" 
            onClick={handleCopyEmail}
          >
            <h3 className="relative z-10 text-[9vw] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white transition-opacity duration-300 group-hover:opacity-10 break-all">
              {email}
            </h3>

            {/* Gradient Text on Hover */}
            <h3 className="absolute inset-0 z-20 text-[9vw] sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-[length:200%_auto] animate-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              {email}
            </h3>

            {/* Icons */}
            <div className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
              <Copy className="w-6 h-6 text-gray-400" />
            </div>

            {/* Copied Tooltip */}
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 10, x: "-50%" }}
                  animate={{ opacity: 1, y: 0, x: "-50%" }}
                  exit={{ opacity: 0, y: -10, x: "-50%" }}
                  className="absolute left-1/2 -top-12 px-4 py-2 bg-white text-black text-sm font-bold rounded-full shadow-xl flex items-center gap-2"
                >
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Copied!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column: The Form */}
        <div className="bg-neutral-900/30 backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl">
          <form onSubmit={handleSubmit} ref={formRef}>
            <FloatingInput
              label="Your Name"
              name="name"
              type="text"
              required
              value={formState.name}
              onChange={handleChange}
            />
            <FloatingInput
              label="Email Address"
              name="email"
              type="email"
              required
              value={formState.email}
              onChange={handleChange}
            />
            {/* 2. Fixed: Input type for Phone */}
            <FloatingInput
              label="Phone Number"
              name="phone"
              type="tel"
              value={formState.phone}
              onChange={handleChange}
            />
            <FloatingInput
              label="Subject / Project Type"
              name="project"
              type="text"
              value={formState.project}
              onChange={handleChange}
            />
            <FloatingInput
              label="Tell us about your project..."
              name="message"
              isTextArea
              required
              value={formState.message}
              onChange={handleChange}
            />

            {/* Buttons Container */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 w-full">
  
  {/* WhatsApp Button */}
  <button
    type="button"
    onClick={openWhatsApp}
    className="w-full sm:flex-1 min-h-[56px] bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-transform hover:scale-[1.02] active:scale-[0.98]"
  >
    <MessageCircle size={20} fill="black" />
    <span className="text-sm sm:text-base">WhatsApp</span>
  </button>

  {/* Submit Button */}
  <motion.button
    type="submit"
    disabled={status === 'loading' || status === 'success'}
    className={`w-full sm:flex-[2] min-h-[56px] rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg
      ${status === 'success' ? 'bg-emerald-500 text-white' 
      : status === 'error' ? 'bg-red-500 text-white' 
      : 'bg-white text-black hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98]'}`}
    layout
  >
    <AnimatePresence mode="wait">
      {status === 'idle' && (
        <motion.div
          key="idle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-sm sm:text-base">Start Production</span>
          <ArrowRight className="w-5 h-5" />
        </motion.div>
      )}

      {status === 'loading' && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <Loader2 className="w-6 h-6 animate-spin" />
        </motion.div>
      )}

      {status === 'success' && (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2"
        >
          <Check className="w-5 h-5" />
          <span className="text-sm sm:text-base">Request Sent!</span>
        </motion.div>
      )}

      {status === 'error' && (
        <motion.span
          key="error"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm sm:text-base"
        >
          Failed. Try WhatsApp.
        </motion.span>
      )}
    </AnimatePresence>
  </motion.button>
</div>

          </form>
        </div>
      </div>
    </section>
  );
};