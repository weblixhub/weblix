import React, { useState, useRef, useCallback, memo, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Send, Phone, Mail, MapPin, Clock,
  CheckCircle, AlertCircle, Loader2, User,
  MessageSquare, Briefcase, ArrowRight,
  Linkedin, Instagram, Twitter, ExternalLink,
  Sparkles, Zap
} from 'lucide-react';

// ============================================
// DATA
// ============================================
const services = [
  { value: "", label: "Select a Service" },
  { value: "web-development", label: "Web Development" },
  { value: "ecommerce", label: "E-Commerce Development" },
  { value: "digital-marketing", label: "Digital Marketing" },
  { value: "seo", label: "SEO Optimization" },
  { value: "branding", label: "Brand & UI/UX Design" },
  { value: "other", label: "Other Services" }
];

const contactDetails = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Dubai Silicon Oasis, Dubai, UAE",
    subValue: "Business Bay Office Available",
    color: "#8B5CF6"
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+971 50 123 4567",
    subValue: "Sun - Thu: 9AM - 6PM",
    href: "tel:+971501234567",
    color: "#10B981"
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "contact@weblix.ae",
    subValue: "We reply within 24 hours",
    href: "mailto:contact@weblix.ae",
    color: "#3B82F6"
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Sunday - Thursday",
    subValue: "9:00 AM - 6:00 PM GST",
    color: "#F59E0B"
  }
];

const socialLinks = [
  { icon: Linkedin, href: "https://linkedin.com/company/weblix", label: "LinkedIn", color: "#0A66C2" },
  { icon: Instagram, href: "https://instagram.com/weblix.ae", label: "Instagram", color: "#E4405F" },
  { icon: Twitter, href: "https://twitter.com/weblix_ae", label: "Twitter", color: "#1DA1F2" }
];

// ============================================
// TYPES
// ============================================
interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// ============================================
// VALIDATION
// ============================================
const validateEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validatePhone = (phone: string): boolean => {
  return /^[\d\s+\-()]{8,}$/.test(phone);
};

const validateForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};
  
  if (!data.name.trim()) {
    errors.name = "Name is required";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }
  
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!validateEmail(data.email)) {
    errors.email = "Please enter a valid email";
  }
  
  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = "Please enter a valid phone number";
  }
  
  if (!data.service) {
    errors.service = "Please select a service";
  }
  
  if (!data.message.trim()) {
    errors.message = "Message is required";
  } else if (data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }
  
  return errors;
};

// ============================================
// INPUT FIELD COMPONENT
// ============================================
const InputField = memo(({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  icon: Icon,
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  icon?: React.ElementType;
  required?: boolean;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const showError = touched && error;
  const showSuccess = touched && !error && value;

  return (
    <div className="space-y-2">
      <label 
        htmlFor={name}
        className="block text-sm font-medium text-gray-300"
      >
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon 
              size={18} 
              className={`transition-colors duration-300 ${
                isFocused ? 'text-cyan-400' : 'text-gray-500'
              }`}
            />
          </div>
        )}
        
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur(e);
          }}
          placeholder={placeholder}
          aria-invalid={showError ? "true" : "false"}
          aria-describedby={showError ? `${name}-error` : undefined}
          className={`
            w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white
            placeholder:text-gray-500 outline-none transition-all duration-300
            ${Icon ? 'pl-12' : ''}
            ${isFocused 
              ? 'border-cyan-500/50 bg-white/[0.05] shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
              : 'border-white/[0.08] hover:border-white/[0.15]'
            }
            ${showError ? 'border-red-500/50' : ''}
            ${showSuccess ? 'border-emerald-500/30' : ''}
          `}
        />
        
        {/* Status Icon */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          {showError && (
            <AlertCircle size={18} className="text-red-400" />
          )}
          {showSuccess && (
            <CheckCircle size={18} className="text-emerald-400" />
          )}
        </div>
      </div>
      
      {/* Error Message */}
      <AnimatePresence>
        {showError && (
          <motion.p
            id={`${name}-error`}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-red-400 flex items-center gap-1"
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

InputField.displayName = 'InputField';

// ============================================
// SELECT FIELD COMPONENT
// ============================================
const SelectField = memo(({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  options,
  icon: Icon,
  required = false
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLSelectElement>) => void;
  error?: string;
  touched?: boolean;
  options: { value: string; label: string }[];
  icon?: React.ElementType;
  required?: boolean;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const showError = touched && error;
  const showSuccess = touched && !error && value;

  return (
    <div className="space-y-2">
      <label 
        htmlFor={name}
        className="block text-sm font-medium text-gray-300"
      >
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
            <Icon 
              size={18} 
              className={`transition-colors duration-300 ${
                isFocused ? 'text-cyan-400' : 'text-gray-500'
              }`}
            />
          </div>
        )}
        
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur(e);
          }}
          aria-invalid={showError ? "true" : "false"}
          className={`
            w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white
            outline-none transition-all duration-300 appearance-none cursor-pointer
            ${Icon ? 'pl-12' : ''}
            ${!value ? 'text-gray-500' : 'text-white'}
            ${isFocused 
              ? 'border-cyan-500/50 bg-white/[0.05] shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
              : 'border-white/[0.08] hover:border-white/[0.15]'
            }
            ${showError ? 'border-red-500/50' : ''}
            ${showSuccess ? 'border-emerald-500/30' : ''}
          `}
        >
          {options.map(opt => (
            <option 
              key={opt.value} 
              value={opt.value}
              className="bg-gray-900 text-white"
            >
              {opt.label}
            </option>
          ))}
        </select>
        
        {/* Dropdown Arrow */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg 
            className={`w-4 h-4 transition-colors duration-300 ${
              isFocused ? 'text-cyan-400' : 'text-gray-500'
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      
      <AnimatePresence>
        {showError && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-red-400 flex items-center gap-1"
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

SelectField.displayName = 'SelectField';

// ============================================
// TEXTAREA FIELD COMPONENT
// ============================================
const TextareaField = memo(({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder,
  required = false
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  required?: boolean;
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const showError = touched && error;
  const showSuccess = touched && !error && value;

  return (
    <div className="space-y-2">
      <label 
        htmlFor={name}
        className="block text-sm font-medium text-gray-300"
      >
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur(e);
          }}
          placeholder={placeholder}
          rows={5}
          aria-invalid={showError ? "true" : "false"}
          className={`
            w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white
            placeholder:text-gray-500 outline-none transition-all duration-300 resize-none
            ${isFocused 
              ? 'border-cyan-500/50 bg-white/[0.05] shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
              : 'border-white/[0.08] hover:border-white/[0.15]'
            }
            ${showError ? 'border-red-500/50' : ''}
            ${showSuccess ? 'border-emerald-500/30' : ''}
          `}
        />
        
        {/* Character Count */}
        <div className="absolute bottom-3 right-3 text-xs text-gray-500">
          {value.length} / 500
        </div>
      </div>
      
      <AnimatePresence>
        {showError && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-red-400 flex items-center gap-1"
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

TextareaField.displayName = 'TextareaField';

// ============================================
// SUBMIT BUTTON
// ============================================
const SubmitButton = memo(({ 
  status, 
  disabled 
}: { 
  status: FormStatus;
  disabled: boolean;
}) => {
  const content = useMemo(() => {
    switch (status) {
      case 'submitting':
        return (
          <>
            <Loader2 size={20} className="animate-spin" />
            <span>Sending...</span>
          </>
        );
      case 'success':
        return (
          <>
            <CheckCircle size={20} />
            <span>Message Sent!</span>
          </>
        );
      case 'error':
        return (
          <>
            <AlertCircle size={20} />
            <span>Try Again</span>
          </>
        );
      default:
        return (
          <>
            <Send size={18} />
            <span>Send Message</span>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </>
        );
    }
  }, [status]);

  const bgColor = useMemo(() => {
    switch (status) {
      case 'success':
        return 'bg-gradient-to-r from-emerald-500 to-green-600';
      case 'error':
        return 'bg-gradient-to-r from-red-500 to-rose-600';
      default:
        return 'bg-gradient-to-r from-cyan-500 to-blue-600';
    }
  }, [status]);

  return (
    <button
      type="submit"
      disabled={disabled || status === 'submitting'}
      className={`
        group w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl
        text-white font-semibold text-base transition-all duration-300
        ${bgColor}
        ${disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'hover:shadow-lg hover:shadow-cyan-500/25 active:scale-[0.98]'
        }
      `}
    >
      {content}
    </button>
  );
});

SubmitButton.displayName = 'SubmitButton';

// ============================================
// CONTACT INFO CARD
// ============================================
const ContactInfoCard = memo(({ 
  item, 
  index 
}: { 
  item: typeof contactDetails[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const content = (
    <div className="flex items-start gap-4">
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${item.color}15` }}
      >
        <item.icon size={22} style={{ color: item.color }} />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-gray-500 mb-1">{item.label}</div>
        <div className="text-white font-medium text-sm mb-0.5 truncate">
          {item.value}
        </div>
        <div className="text-xs text-gray-500 truncate">
          {item.subValue}
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
    >
      {item.href ? (
        <a
          href={item.href}
          className="group block p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.12] transition-all duration-300"
          aria-label={`${item.label}: ${item.value}`}
        >
          {content}
        </a>
      ) : (
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          {content}
        </div>
      )}
    </motion.div>
  );
});

ContactInfoCard.displayName = 'ContactInfoCard';

// ============================================
// SOCIAL LINKS
// ============================================
const SocialLinks = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="pt-6 border-t border-white/[0.06]"
    >
      <h4 className="text-sm font-medium text-gray-400 mb-4">Follow Us</h4>
      <div className="flex items-center gap-3">
        {socialLinks.map(social => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:border-white/[0.15] transition-all duration-300"
            aria-label={`Follow us on ${social.label}`}
            style={{ 
              ['--hover-color' as string]: social.color 
            }}
          >
            <social.icon 
              size={18} 
              className="text-gray-400 transition-colors duration-300 group-hover:text-[var(--hover-color)]"
            />
          </a>
        ))}
      </div>
    </motion.div>
  );
});

SocialLinks.displayName = 'SocialLinks';

// ============================================
// SUCCESS MESSAGE
// ============================================
const SuccessMessage = memo(({ onReset }: { onReset: () => void }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="text-center py-12"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", delay: 0.1 }}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mx-auto mb-6"
    >
      <CheckCircle size={40} className="text-white" />
    </motion.div>
    
    <h3 className="text-2xl font-bold text-white mb-2">
      Message Sent Successfully!
    </h3>
    <p className="text-gray-400 mb-6">
      We'll get back to you within 24 hours.
    </p>
    
    <button
      onClick={onReset}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
    >
      <span>Send Another Message</span>
      <ArrowRight size={16} />
    </button>
  </motion.div>
));

SuccessMessage.displayName = 'SuccessMessage';

// ============================================
// SECTION HEADER
// ============================================
const SectionHeader = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center mb-12 lg:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-5"
      >
        <MessageSquare size={14} className="text-cyan-400" />
        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Get in Touch
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
      >
        <span className="text-white">Contact </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Weblix
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.15 }}
        className="text-gray-400 text-base lg:text-lg max-w-2xl mx-auto"
      >
        Contact Weblix Digital Agency in Dubai, UAE for web development, 
        e-commerce, and marketing solutions that drive real business growth.
      </motion.p>
    </div>
  );
});

SectionHeader.displayName = 'SectionHeader';

// ============================================
// MAIN CONTACT FORM SECTION
// ============================================
export const ContactFormSection = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  const handleChange = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }, [errors]);

  const handleBlur = useCallback((
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    // Validate single field
    const fieldErrors = validateForm(formData);
    if (fieldErrors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: fieldErrors[name as keyof FormErrors] }));
    }
  }, [formData]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({
      name: true,
      email: true,
      phone: true,
      service: true,
      message: true
    });
    
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    
    setStatus('submitting');
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setStatus('success');
    } catch (error) {
      setStatus('error');
    }
  }, [formData]);

  const handleReset = useCallback(() => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
    setErrors({});
    setTouched({});
    setStatus('idle');
  }, []);

  const isFormValid = useMemo(() => {
    return Object.keys(validateForm(formData)).length === 0;
  }, [formData]);

  return (
    <section 
      ref={sectionRef}
      id="contact-form"
      className="relative py-16 sm:py-20 lg:py-28 bg-[#030303] overflow-hidden"
      aria-labelledby="contact-form-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-cyan-500/[0.04] rounded-full blur-[120px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-blue-500/[0.04] rounded-full blur-[100px] translate-x-1/2" />
        
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="p-6 sm:p-8 rounded-2xl lg:rounded-3xl bg-white/[0.02] border border-white/[0.06]">
              
              {status === 'success' ? (
                <SuccessMessage onReset={handleReset} />
              ) : (
                <form 
                  ref={formRef}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Name & Email Row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.name}
                      touched={touched.name}
                      placeholder="John Doe"
                      icon={User}
                      required
                    />
                    
                    <InputField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.email}
                      touched={touched.email}
                      placeholder="john@example.com"
                      icon={Mail}
                      required
                    />
                  </div>

                  {/* Phone & Service Row */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <InputField
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.phone}
                      touched={touched.phone}
                      placeholder="+971 50 123 4567"
                      icon={Phone}
                    />
                    
                    <SelectField
                      label="Service Interested In"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={errors.service}
                      touched={touched.service}
                      options={services}
                      icon={Briefcase}
                      required
                    />
                  </div>

                  {/* Message */}
                  <TextareaField
                    label="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errors.message}
                    touched={touched.message}
                    placeholder="Tell us about your project..."
                    required
                  />

                  {/* Submit */}
                  <SubmitButton 
                    status={status}
                    disabled={!isFormValid && Object.keys(touched).length > 0}
                  />

                  {/* Privacy Note */}
                  <p className="text-xs text-gray-500 text-center">
                    By submitting, you agree to our{' '}
                    <a href="/privacy" className="text-cyan-400 hover:underline">
                      Privacy Policy
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>

          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Contact Info Cards */}
            {contactDetails.map((item, i) => (
              <ContactInfoCard key={item.label} item={item} index={i} />
            ))}

            {/* Social Links */}
            <SocialLinks />

            {/* Quick Response Badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                  <Zap size={20} className="text-cyan-400" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Quick Response</div>
                  <div className="text-xs text-gray-400">We reply within 24 hours</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Weblix Digital Agency",
            "url": "https://weblix.ae",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+971-50-123-4567",
              "email": "contact@weblix.ae",
              "contactType": "customer service",
              "areaServed": "AE",
              "availableLanguage": ["en", "ar"]
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dubai",
              "addressCountry": "UAE",
              "addressRegion": "Dubai Silicon Oasis"
            }
          })
        }}
      />
    </section>
  );
};

export default ContactFormSection;