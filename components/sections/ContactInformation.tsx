import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Globe, 
  Clock, Users, MessageCircle, 
  Linkedin, Instagram, MessageSquare,
  ChevronRight, Sparkles, Award
} from 'lucide-react';

const ContactInformation = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  // Optimized fade-in animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        mass: 0.5
      }
    }
  };

  // Lazy load map after component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMapLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  // Contact details
  const contactInfo = [
    {
      id: 'address',
      icon: MapPin,
      title: 'Office Address',
      value: 'Weblix Digital Agency',
      details: 'Dubai, United Arab Emirates',
      color: '#3B82F6',
      action: () => window.open('https://maps.google.com/?q=Dubai+UAE', '_blank'),
      gradient: 'from-blue-500/20 to-cyan-500/20'
    },
    {
      id: 'phone',
      icon: Phone,
      title: 'Phone Number',
      value: '+971 50 123 4567',
      details: 'Available 24/7',
      color: '#10B981',
      action: () => window.open('tel:+971501234567', '_self'),
      gradient: 'from-emerald-500/20 to-teal-500/20'
    },
    {
      id: 'email',
      icon: Mail,
      title: 'Email Address',
      value: 'hello@weblix.ae',
      details: 'Response within 1 hour',
      color: '#8B5CF6',
      action: () => window.open('mailto:hello@weblix.ae', '_self'),
      gradient: 'from-purple-500/20 to-violet-500/20'
    },
    {
      id: 'hours',
      icon: Clock,
      title: 'Business Hours',
      value: 'Sunday - Thursday',
      details: '9:00 AM - 6:00 PM GST',
      color: '#F59E0B',
      gradient: 'from-amber-500/20 to-orange-500/20'
    }
  ];

  // Social links
  const socialLinks = [
    { icon: Linkedin, label: 'LinkedIn', color: '#0077B5', url: 'https://linkedin.com/company/weblix' },
    { icon: Instagram, label: 'Instagram', color: '#E4405F', url: 'https://instagram.com/weblix' },
    { icon: MessageSquare, label: 'WhatsApp', color: '#25D366', url: 'https://wa.me/+966578789448' }
  ];

  return (
    <section 
      className="relative py-16 md:py-24 bg-black text-white"
      aria-labelledby="contact-info-heading"
      style={{ 
        transform: 'translateZ(0)',
        backfaceVisibility: 'hidden'
      }}
    >
      {/* Static background gradient */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: 'radial-gradient(ellipse at 20% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)'
          }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold uppercase tracking-widest text-gray-300">
              Get in Touch
            </span>
          </motion.div>

          <h2 
            id="contact-info-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
          >
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">Information</span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Reach out to Dubai's premier digital agency for web development, e-commerce, and marketing solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column - Contact Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              {contactInfo.map((item) => (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  whileHover={{ 
                    y: -4,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                  onHoverStart={() => setHoveredItem(item.id)}
                  onHoverEnd={() => setHoveredItem(null)}
                  onClick={item.action}
                  className={`relative group cursor-pointer rounded-xl backdrop-blur-sm border transition-all duration-300 ${
                    hoveredItem === item.id 
                      ? 'border-white/30 bg-white/10' 
                      : 'border-white/10 bg-white/5'
                  }`}
                  style={{ 
                    transform: 'translateZ(0)',
                    willChange: 'transform'
                  }}
                >
                  {/* Gradient overlay on hover */}
                  <div 
                    className={`absolute inset-0 rounded-xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  <div className="relative p-6 flex items-start gap-4">
                    {/* Icon with glow effect */}
                    <motion.div
                      animate={hoveredItem === item.id ? { scale: 1.1 } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="flex-shrink-0"
                    >
                      <div 
                        className="p-3 rounded-lg backdrop-blur-sm border flex items-center justify-center"
                        style={{ 
                          background: `${item.color}15`,
                          borderColor: `${item.color}30`
                        }}
                      >
                        <item.icon className="w-6 h-6" style={{ color: item.color }} />
                      </div>
                    </motion.div>

                    <div className="flex-1">
                      <div className="text-sm text-gray-400 mb-1">{item.title}</div>
                      <div className="text-xl font-bold text-white mb-1">{item.value}</div>
                      <div className="text-sm text-gray-300">{item.details}</div>
                    </div>

                    {/* Arrow indicator */}
                    {item.id !== 'hours' && (
                      <motion.div
                        animate={hoveredItem === item.id ? { x: 4 } : { x: 0 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="flex-shrink-0"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-white" />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Social Links */}
              <motion.div
                variants={itemVariants}
                className="mt-8"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Connect With Us</h3>
                  <p className="text-gray-400 text-sm">Follow for updates and insights</p>
                </div>

                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="group relative"
                      style={{ 
                        transform: 'translateZ(0)',
                        willChange: 'transform'
                      }}
                      aria-label={`Follow us on ${social.label}`}
                    >
                      <div 
                        className="p-3 rounded-xl backdrop-blur-sm border transition-all duration-300 group-hover:border-white/30"
                        style={{ 
                          background: `${social.color}10`,
                          borderColor: `${social.color}20`
                        }}
                      >
                        <social.icon className="w-5 h-5" style={{ color: social.color }} />
                      </div>
                      
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 rounded text-xs bg-gray-900 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                        {social.label}
                      </div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              {/* Trust Badges */}
              <motion.div
                variants={itemVariants}
                className="mt-8 grid grid-cols-2 gap-3"
              >
                <div className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-4 h-4 text-amber-400" />
                    <div className="text-xs font-semibold text-white">Award-Winning</div>
                  </div>
                  <div className="text-xs text-gray-400">Digital Agency</div>
                </div>
                <div className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-cyan-400" />
                    <div className="text-xs font-semibold text-white">Expert Team</div>
                  </div>
                  <div className="text-xs text-gray-400">Dubai Based</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Map */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: 0.2 }}
              className="h-[400px] md:h-[500px] lg:h-full rounded-2xl overflow-hidden border border-white/10 bg-gray-900/50 backdrop-blur-sm"
              style={{ 
                transform: 'translateZ(0)',
                willChange: 'transform'
              }}
            >
              {/* Map Header */}
              <div className="p-4 border-b border-white/10 bg-gradient-to-r from-gray-900/80 to-black/80">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-cyan-400" />
                    <div>
                      <div className="text-sm font-semibold text-white">Our Location</div>
                      <div className="text-xs text-gray-400">Dubai, United Arab Emirates</div>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open('https://maps.google.com/?q=Dubai+UAE', '_blank')}
                    className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-xs font-medium hover:bg-white/20 transition-colors"
                    style={{ 
                      transform: 'translateZ(0)',
                      willChange: 'transform'
                    }}
                  >
                    Open in Maps
                  </motion.button>
                </div>
              </div>

              {/* Interactive Map */}
              <div 
                ref={mapRef}
                className="relative w-full h-[calc(100%-64px)]"
              >
                {/* Fallback/Static Map Image (SEO friendly) */}
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2070&auto=format&fit=crop"
                  alt="Dubai, United Arab Emirates - Business District"
                  className="w-full h-full object-cover opacity-80"
                  loading="lazy"
                />

                {/* Map Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="p-4 rounded-xl backdrop-blur-xl bg-black/80 border border-white/20">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-semibold text-white mb-1">
                          Weblix Digital Agency - Dubai Office
                        </div>
                        <div className="text-xs text-gray-300">
                          Serving clients across UAE and GCC region with premium digital solutions
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <div className="text-xs">
                            <div className="text-gray-400">Local Time</div>
                            <div className="text-white font-medium">GST (UTC+4)</div>
                          </div>
                          <div className="text-xs">
                            <div className="text-gray-400">Business District</div>
                            <div className="text-white font-medium">Central Dubai</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Controls (Visual only) */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 rounded-lg backdrop-blur-sm bg-black/60 border border-white/20 flex items-center justify-center"
                    style={{ 
                      transform: 'translateZ(0)',
                      willChange: 'transform'
                    }}
                    aria-label="Zoom in"
                  >
                    <span className="text-white text-lg">+</span>
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-8 h-8 rounded-lg backdrop-blur-sm bg-black/60 border border-white/20 flex items-center justify-center"
                    style={{ 
                      transform: 'translateZ(0)',
                      willChange: 'transform'
                    }}
                    aria-label="Zoom out"
                  >
                    <span className="text-white text-lg">−</span>
                  </motion.button>
                </div>

                {/* Map Marker */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    y: [0, -5, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ 
                    transform: 'translateZ(0)',
                    willChange: 'transform'
                  }}
                >
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-white" />
                    </div>
                    {/* Pulse effect */}
                    <div className="absolute inset-0 rounded-full bg-cyan-500/30 animate-ping" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-3 gap-4 mt-6"
            >
              <div className="p-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-bold text-white mb-1">24/7</div>
                <div className="text-xs text-gray-400">Support</div>
              </div>
              <div className="p-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-bold text-white mb-1">1h</div>
                <div className="text-xs text-gray-400">Response</div>
              </div>
              <div className="p-3 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 text-center">
                <div className="text-lg font-bold text-white mb-1">99%</div>
                <div className="text-xs text-gray-400">Satisfaction</div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "DigitalAgency",
              "name": "Weblix Digital Agency",
              "description": "Premier digital agency in Dubai specializing in web development, e-commerce, and digital marketing solutions",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dubai",
                "addressRegion": "Dubai",
                "addressCountry": "United Arab Emirates"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+971-50-123-4567",
                "contactType": "customer service",
                "email": "weblixhub@gmail.com",
                "availableLanguage": ["English", "Arabic"]
              },
              "openingHours": "Su-Th 09:00-18:00",
              "url": "https://weblix.ae"
            })
          }}
        />

        {/* Hidden SEO Content */}
        <div className="sr-only" aria-hidden="true">
          <h2>Contact Information - Weblix Digital Agency Dubai</h2>
          <h3>Contact Weblix Digital Agency in Dubai, UAE</h3>
          <p>Weblix Digital Agency is located in Dubai, United Arab Emirates, serving clients across the GCC region with web development, e-commerce solutions, and digital marketing services.</p>
          <p>Address: Weblix Digital Agency, Dubai, United Arab Emirates</p>
          <p>Phone:+966 57 878 9448</p>
          <p>Email: weblixhub@gmail.com</p>
          <p>Business Hours: Sunday to Thursday, 9:00 AM to 6:00 PM GST</p>
          <p>Keywords: contact digital agency Dubai, web development company UAE, e-commerce agency Dubai, marketing agency contact, Dubai tech company, UAE business contact</p>
        </div>
      </div>

      {/* Performance CSS */}
      <style jsx global>{`
        @keyframes ping {
          75%, 100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        .animate-ping {
          animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        /* Force GPU acceleration */
        .gpu-accelerated {
          transform: translateZ(0);
          backface-visibility: hidden;
          perspective: 1000px;
        }

        /* Optimize animations */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
    </section>
  );
};

export default ContactInformation;
