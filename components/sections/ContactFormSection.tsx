import React, { useState, useRef, useCallback, memo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  User, Mail, Phone, Briefcase, MessageSquare,
  FileText, Send, ArrowRight, ArrowLeft, Check,
  MapPin, Clock, Facebook, Instagram, Twitter,
  AlertCircle, CheckCircle, Loader2, Upload,
  Zap, X
} from 'lucide-react';
import emailjs from '@emailjs/browser';

// ============================================
// TYPES
// ============================================
interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
 }

interface FormErrors {
  [key: string]: string | undefined;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// ============================================
// DATA
// ============================================
const services = [
  { value: 'web-development', label: 'Web Development', icon: '💻', desc: 'Custom websites & web apps' },
  { value: 'ecommerce', label: 'E-Commerce', icon: '🛒', desc: 'Shopify & online stores' },
  { value: 'digital-marketing', label: 'Digital Marketing', icon: '📈', desc: 'SEO, Ads & Social Media' },
  { value: 'branding', label: 'Brand Design', icon: '🎨', desc: 'Logo & visual identity' },
];

const budgetRanges = [
  { value: '5k-10k', label: 'AED 5K - 10K' },
  { value: '10k-25k', label: 'AED 10K - 25K' },
  { value: '25k-50k', label: 'AED 25K - 50K' },
  { value: '50k+', label: 'AED 50K+' },
];

const timelines = [
  { value: 'asap', label: 'ASAP' },
  { value: '1-month', label: '1 Month' },
  { value: '2-3-months', label: '2-3 Months' },
  { value: 'flexible', label: 'Flexible' },
];

const contactDetails = [
  { icon: MapPin, label: 'Visit Us', value: 'Dubai, UAE', color: '#8B5CF6' },
  { icon: Phone, label: 'Call Us', value: '+966 57 878 9448', href: 'tel:+966578789448', color: '#10B981' },
  { icon: Mail, label: 'Email Us', value: 'weblixhub@gmail.com', href: 'mailto:weblixhub@gmail.com', color: '#3B82F6' },
  { icon: Clock, label: 'Hours', value: 'Sun-Fri: 9AM-6PM', color: '#F59E0B' },
];

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61585312277448', label: 'Facebook', color: '#0A66C2' },
  { icon: Instagram, href: '#', label: 'Instagram', color: '#E4405F' },
  { icon: Twitter, href: '#', label: 'Twitter', color: '#1DA1F2' },
];

const steps = [
  { id: 1, title: 'Your Info', icon: User },
  { id: 2, title: 'Service', icon: Briefcase },
  { id: 3, title: 'Details', icon: MessageSquare },
  { id: 4, title: 'Review', icon: FileText },
];

// ============================================
// VALIDATION
// ============================================
const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePhone = (phone: string): boolean => !phone || /^[\d\s+\-()]{8,}$/.test(phone);

const validateStep = (step: number, data: FormData): FormErrors => {
  const errors: FormErrors = {};

  if (step === 1) {
    if (!data.name.trim()) errors.name = 'Name is required';
    else if (data.name.trim().length < 2) errors.name = 'Name too short';

    if (!data.email.trim()) errors.email = 'Email is required';
    else if (!validateEmail(data.email)) errors.email = 'Invalid email';

    if (data.phone && !validatePhone(data.phone)) errors.phone = 'Invalid phone';
  }

  if (step === 2) {
    if (!data.service) errors.service = 'Please select a service';
  }

  if (step === 3) {
    if (!data.message.trim()) errors.message = 'Please describe your project';
    else if (data.message.trim().length < 20) errors.message = 'Please provide more details (min 20 chars)';
  }

  return errors;
};

// ============================================
// HELPER: Get Labels from Values
// ============================================
const getServiceLabel = (value: string): string => {
  return services.find(s => s.value === value)?.label || value;
};

const getBudgetLabel = (value: string): string => {
  return budgetRanges.find(b => b.value === value)?.label || 'Not specified';
};

const getTimelineLabel = (value: string): string => {
  return timelines.find(t => t.value === value)?.label || 'Not specified';
};

const formatDateTime = (): string => {
  const now = new Date();
  return now.toLocaleString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
};

// ============================================
// PROGRESS INDICATOR
// ============================================
const ProgressIndicator = memo(({ currentStep }: { currentStep: number }) => (
  <div className="flex items-center justify-center gap-2 mb-8">
    {steps.map((step, index) => {
      const isCompleted = currentStep > step.id;
      const isCurrent = currentStep === step.id;

      return (
        <React.Fragment key={step.id}>
          <div className="flex flex-col items-center">
            <motion.div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium
                transition-all duration-300 border-2
                ${isCompleted
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : isCurrent
                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400'
                    : 'bg-white/5 border-white/10 text-gray-500'
                }
              `}
              animate={{ scale: isCurrent ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {isCompleted ? <Check size={18} /> : <step.icon size={18} />}
            </motion.div>
            <span className={`text-xs mt-2 hidden sm:block ${isCurrent ? 'text-cyan-400' : 'text-gray-500'}`}>
              {step.title}
            </span>
          </div>

          {index < steps.length - 1 && (
            <div className="w-8 sm:w-12 h-0.5 bg-white/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: isCompleted ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}
        </React.Fragment>
      );
    })}
  </div>
));

ProgressIndicator.displayName = 'ProgressIndicator';

// ============================================
// INPUT FIELD
// ============================================
const InputField = memo(({
  label, name, type = 'text', value, onChange, error, placeholder, icon: Icon, required
}: {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  placeholder?: string;
  icon?: React.ElementType;
  required?: boolean;
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-sm font-medium text-gray-300">
        {label}{required && <span className="text-red-400 ml-1">*</span>}
      </label>

      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <Icon size={18} className={`transition-colors ${isFocused ? 'text-cyan-400' : 'text-gray-500'}`} />
          </div>
        )}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white
            placeholder:text-gray-500 outline-none transition-all duration-300
            ${Icon ? 'pl-12' : ''}
            ${isFocused ? 'border-cyan-500/50 bg-white/[0.05]' : 'border-white/[0.08]'}
            ${error ? 'border-red-500/50' : ''}
          `}
        />

        {error && <AlertCircle size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-red-400" />}
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-xs text-red-400 flex items-center gap-1"
          >
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

InputField.displayName = 'InputField';

// ============================================
// SERVICE CARD
// ============================================
const ServiceCard = memo(({
  service, isSelected, onSelect
}: {
  service: typeof services[0];
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    type="button"
    onClick={onSelect}
    className={`
      relative p-4 rounded-xl border text-left transition-all duration-300 w-full
      ${isSelected
        ? 'bg-cyan-500/10 border-cyan-500/50'
        : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.12]'
      }
    `}
  >
    <div className="flex items-start gap-3">
      <span className="text-2xl">{service.icon}</span>
      <div className="flex-1 min-w-0">
        <div className={`font-medium ${isSelected ? 'text-cyan-400' : 'text-white'}`}>
          {service.label}
        </div>
        <div className="text-xs text-gray-500 mt-0.5">{service.desc}</div>
      </div>
      {isSelected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-5 h-5 rounded-full bg-cyan-500 flex items-center justify-center"
        >
          <Check size={12} className="text-white" />
        </motion.div>
      )}
    </div>
  </button>
));

ServiceCard.displayName = 'ServiceCard';

// ============================================
// OPTION BUTTON
// ============================================
const OptionButton = memo(({
  label, isSelected, onSelect
}: {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <button
    type="button"
    onClick={onSelect}
    className={`
      px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300
      ${isSelected
        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
        : 'bg-white/[0.03] text-gray-400 border border-white/[0.06] hover:bg-white/[0.05]'
      }
    `}
  >
    {label}
  </button>
));

OptionButton.displayName = 'OptionButton';

// ============================================
// FILE UPLOAD
 
// ============================================
// STEP 1: PERSONAL INFO
// ============================================
const Step1PersonalInfo = memo(({
  data, errors, onChange
}: {
  data: FormData;
  errors: FormErrors;
  onChange: (name: string, value: string) => void;
}) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
    className="space-y-5"
  >
    <div className="text-center mb-6">
      <h3 className="text-xl font-semibold text-white mb-2">Tell Us About Yourself</h3>
      <p className="text-sm text-gray-400">We'd love to know who we're working with</p>
    </div>

    <InputField
      label="Full Name"
      name="name"
      value={data.name}
      onChange={(e) => onChange('name', e.target.value)}
      error={errors.name}
      placeholder="John Doe"
      icon={User}
      required
    />

    <InputField
      label="Email Address"
      name="email"
      type="email"
      value={data.email}
      onChange={(e) => onChange('email', e.target.value)}
      error={errors.email}
      placeholder="john@example.com"
      icon={Mail}
      required
    />

    <InputField
      label="Phone Number"
      name="phone"
      type="tel"
      value={data.phone}
      onChange={(e) => onChange('phone', e.target.value)}
      error={errors.phone}
      placeholder="+971 50 123 4567"
      icon={Phone}
    />
  </motion.div>
));

Step1PersonalInfo.displayName = 'Step1PersonalInfo';

// ============================================
// STEP 2: SERVICE SELECTION
// ============================================
const Step2ServiceSelection = memo(({
  data, errors, onChange
}: {
  data: FormData;
  errors: FormErrors;
  onChange: (name: string, value: string) => void;
}) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
    className="space-y-6"
  >
    <div className="text-center mb-6">
      <h3 className="text-xl font-semibold text-white mb-2">What Do You Need?</h3>
      <p className="text-sm text-gray-400">Select the service that best fits your project</p>
    </div>

    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-300 mb-3">
        Service Type <span className="text-red-400">*</span>
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {services.map((service) => (
          <ServiceCard
            key={service.value}
            service={service}
            isSelected={data.service === service.value}
            onSelect={() => onChange('service', service.value)}
          />
        ))}
      </div>
      {errors.service && (
        <p className="text-xs text-red-400 flex items-center gap-1 mt-2">
          <AlertCircle size={12} /> {errors.service}
        </p>
      )}
    </div>

    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        Budget Range <span className="text-gray-500">(optional)</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {budgetRanges.map((range) => (
          <OptionButton
            key={range.value}
            label={range.label}
            isSelected={data.budget === range.value}
            onSelect={() => onChange('budget', data.budget === range.value ? '' : range.value)}
          />
        ))}
      </div>
    </div>

    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-300">
        Timeline <span className="text-gray-500">(optional)</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {timelines.map((t) => (
          <OptionButton
            key={t.value}
            label={t.label}
            isSelected={data.timeline === t.value}
            onSelect={() => onChange('timeline', data.timeline === t.value ? '' : t.value)}
          />
        ))}
      </div>
    </div>
  </motion.div>
));

Step2ServiceSelection.displayName = 'Step2ServiceSelection';

// ============================================
// STEP 3: PROJECT DETAILS
// ============================================
const Step3ProjectDetails = memo(({
  data, errors, onChange
}: {
  data: FormData;
  errors: FormErrors;
  onChange: (name: string, value: string) => void;
 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Tell Us About Your Project</h3>
        <p className="text-sm text-gray-400">The more details, the better we can help</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-sm font-medium text-gray-300">
          Project Description <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <textarea
            id="message"
            value={data.message}
            onChange={(e) => onChange('message', e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Describe your project, goals, and any specific requirements..."
            rows={6}
            maxLength={1000}
            className={`
              w-full px-4 py-3.5 rounded-xl bg-white/[0.03] border text-white resize-none
              placeholder:text-gray-500 outline-none transition-all duration-300
              ${isFocused ? 'border-cyan-500/50 bg-white/[0.05]' : 'border-white/[0.08]'}
              ${errors.message ? 'border-red-500/50' : ''}
            `}
          />
          <div className="absolute bottom-3 right-3 text-xs text-gray-500">
            {data.message.length} / 1000
          </div>
        </div>
        {errors.message && (
          <p className="text-xs text-red-400 flex items-center gap-1">
            <AlertCircle size={12} /> {errors.message}
          </p>
        )}
      </div>

     
    </motion.div>
  );
});

Step3ProjectDetails.displayName = 'Step3ProjectDetails';

// ============================================
// STEP 4: REVIEW
// ============================================
const Step4Review = memo(({ data }: { data: FormData }) => {
  const selectedService = services.find(s => s.value === data.service);
  const selectedBudget = budgetRanges.find(b => b.value === data.budget);
  const selectedTimeline = timelines.find(t => t.value === data.timeline);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Review Your Information</h3>
        <p className="text-sm text-gray-400">Make sure everything looks good before submitting</p>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium mb-3">
            <User size={16} /> Personal Information
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Name</span>
              <span className="text-white">{data.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Email</span>
              <span className="text-white">{data.email}</span>
            </div>
            {data.phone && (
              <div className="flex justify-between">
                <span className="text-gray-500">Phone</span>
                <span className="text-white">{data.phone}</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium mb-3">
            <Briefcase size={16} /> Service Details
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Service</span>
              <span className="text-white">{selectedService?.label}</span>
            </div>
            {selectedBudget && (
              <div className="flex justify-between">
                <span className="text-gray-500">Budget</span>
                <span className="text-white">{selectedBudget.label}</span>
              </div>
            )}
            {selectedTimeline && (
              <div className="flex justify-between">
                <span className="text-gray-500">Timeline</span>
                <span className="text-white">{selectedTimeline.label}</span>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
          <div className="flex items-center gap-2 text-cyan-400 text-sm font-medium mb-3">
            <MessageSquare size={16} /> Project Description
          </div>
          <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{data.message}</p>
          
        </div>
      </div>
    </motion.div>
  );
});

Step4Review.displayName = 'Step4Review';

// ============================================
// SUCCESS MESSAGE
// ============================================
const SuccessMessage = memo(({ onReset }: { onReset: () => void }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="text-center py-8"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", delay: 0.1 }}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mx-auto mb-6"
    >
      <CheckCircle size={40} className="text-white" />
    </motion.div>

    <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
    <p className="text-gray-400 mb-6 max-w-sm mx-auto">
      Your message has been sent successfully. We'll get back to you within 24 hours.
    </p>

    <button
      onClick={onReset}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
    >
      Send Another Message
    </button>
  </motion.div>
));

SuccessMessage.displayName = 'SuccessMessage';

// ============================================
// ERROR MESSAGE
// ============================================
const ErrorMessage = memo(({ onRetry }: { onRetry: () => void }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    className="text-center py-8"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", delay: 0.1 }}
      className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center mx-auto mb-6"
    >
      <AlertCircle size={40} className="text-white" />
    </motion.div>

    <h3 className="text-2xl font-bold text-white mb-2">Something Went Wrong</h3>
    <p className="text-gray-400 mb-6 max-w-sm mx-auto">
      We couldn't send your message. Please try again or contact us directly.
    </p>

    <button
      onClick={onRetry}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
    >
      Try Again
    </button>
  </motion.div>
));

ErrorMessage.displayName = 'ErrorMessage';

// ============================================
// CONTACT INFO SIDEBAR
// ============================================
const ContactSidebar = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="space-y-4"
    >
      {contactDetails.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 + i * 0.1 }}
        >
          {item.href ? (
            <a
              href={item.href}
              className="group flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] transition-colors"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <div>
                <div className="text-xs text-gray-500">{item.label}</div>
                <div className="text-white font-medium text-sm">{item.value}</div>
              </div>
            </a>
          ) : (
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon size={20} style={{ color: item.color }} />
              </div>
              <div>
                <div className="text-xs text-gray-500">{item.label}</div>
                <div className="text-white font-medium text-sm">{item.value}</div>
              </div>
            </div>
          )}
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.7 }}
        className="pt-4 border-t border-white/[0.06]"
      >
        <div className="text-sm text-gray-400 mb-3">Follow Us</div>
        <div className="flex gap-2">
          {socialLinks.map(social => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center hover:bg-white/[0.06] transition-colors group"
              aria-label={social.label}
            >
              <social.icon size={18} className="text-gray-400 group-hover:text-white transition-colors" />
            </a>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.8 }}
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
  );
});

ContactSidebar.displayName = 'ContactSidebar';

// ============================================
// MAIN COMPONENT
// ============================================
const ContactFormSection = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    timeline: '',
    message: '', 
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  const handleChange = useCallback((name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  }, [errors]);

  

  const handleNext = useCallback(() => {
    const stepErrors = validateStep(currentStep, formData);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setCurrentStep(prev => Math.min(prev + 1, 4));
  }, [currentStep, formData]);

  const handlePrev = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

 

const handleSubmit = useCallback(async () => {
  setStatus("submitting");

  const serviceId = "service_ea5s7eb";
  const templateId = "template_l04oque";
  const publicKey = "gKWshdnSDmqyq0qxT";

  // Prepare template parameters matching your EmailJS template
  const templateParams = {
    name: formData.name,
    email: formData.email,
    phone: formData.phone || "Not provided",
    project: getServiceLabel(formData.service),
    budget: getBudgetLabel(formData.budget),
    timeline: getTimelineLabel(formData.timeline),
    message: formData.message,
    time: formatDateTime(),
    // File info if needed (EmailJS doesn't support file attachments directly)
  };

  console.log("params:", templateParams);

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      { publicKey : publicKey }
    );

    console.log("EmailJS Response:", response);

    if (response.status === 200 && response.text === "OK") {
      setStatus("success");
    } else {
      setStatus("error");
    }
  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("error");
  }
}, [formData]);


  const handleReset = useCallback(() => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      budget: '',
      timeline: '',
      message: '', 
    });
    setErrors({});
    setCurrentStep(1);
    setStatus('idle');
  }, []);

  const handleRetry = useCallback(() => {
    setStatus('idle');
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact-form"
      className="relative py-16 sm:py-20 lg:py-28 bg-[#030303] overflow-hidden"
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

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-5">
            <MessageSquare size={14} className="text-cyan-400" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">Contact Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            <span className="text-white">Get in Touch with </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Weblix</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Contact Weblix Digital Agency in Dubai, UAE for web development, e-commerce, and marketing solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="p-6 sm:p-8 rounded-2xl lg:rounded-3xl bg-white/[0.02] border border-white/[0.06]">

              {status === 'success' ? (
                <SuccessMessage onReset={handleReset} />
              ) : status === 'error' ? (
                <ErrorMessage onRetry={handleRetry} />
              ) : (
                <>
                  <ProgressIndicator currentStep={currentStep} />

                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <Step1PersonalInfo data={formData} errors={errors} onChange={handleChange} />
                    )}
                    {currentStep === 2 && (
                      <Step2ServiceSelection data={formData} errors={errors} onChange={handleChange} />
                    )}
                    {currentStep === 3 && (
                      <Step3ProjectDetails data={formData} errors={errors} onChange={handleChange}  />
                    )}
                    {currentStep === 4 && (
                      <Step4Review data={formData} />
                    )}
                  </AnimatePresence>

                  {/* Navigation */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={handlePrev}
                      disabled={currentStep === 1}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-colors ${
                        currentStep === 1
                          ? 'text-gray-600 cursor-not-allowed'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <ArrowLeft size={18} /> Back
                    </button>

                    {currentStep < 4 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-shadow"
                      >
                        Continue <ArrowRight size={18} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={status === 'submitting'}
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold hover:shadow-lg hover:shadow-emerald-500/25 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {status === 'submitting' ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={18} />
                            Send Message
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <ContactSidebar />
          </div>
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
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+966-57-878-9448",
              "email": "weblixhub@gmail.com",
              "contactType": "customer service",
              "areaServed": ["AE", "SA"]
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dubai",
              "addressCountry": "UAE"
            }
          })
        }}
      />
    </section>
  );
};

export default ContactFormSection;