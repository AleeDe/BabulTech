import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ServiceCard } from './ServiceCard';
import { CaseStudyCard } from './CaseStudyCard';
import { 
  Cloud, 
  Code, 
  Workflow, 
  Star, 
  Users, 
  Award,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  X,
  Check,
  Landmark,
  ShoppingCart,
  GraduationCap,
  ShieldCheck,
  Factory,
  Bot
} from 'lucide-react';
import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'motion/react';

// Before/After Animation Component
function BeforeAfterShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pointerRaf = useRef<number | null>(null);
  const metricRotateX = useSpring(0, { stiffness: 110, damping: 20, mass: 0.5 });
  const metricRotateY = useSpring(0, { stiffness: 110, damping: 20, mass: 0.5 });
  const panelRotateY = useSpring(0, { stiffness: 90, damping: 18, mass: 0.6 });
  const beforeRotateY = useTransform(panelRotateY, (value) => -value);

  const services = [
    {
      name: 'Salesforce',
      color: '#1B66E3',
      gradient: 'from-blue-500 via-blue-600 to-indigo-600',
      glowColor: 'rgba(27, 102, 227, 0.4)',
      icon: '⚡',
      before: {
        title: 'Before Babultech',
        items: [
          { text: 'Manual data entry eating 10+ hrs/week', icon: '⏰' },
          { text: 'Sales pipeline scattered across tools', icon: '📊' },
          { text: 'No visibility into customer journey', icon: '👁️' },
          { text: 'Custom reporting takes days', icon: '📈' }
        ]
      },
      after: {
        title: 'After Babultech',
        items: [
          { text: 'Automated workflows save 60% time', icon: '🚀' },
          { text: 'Unified CRM with real-time insights', icon: '💎' },
          { text: 'Complete customer 360° view', icon: '🎯' },
          { text: 'One-click custom reports', icon: '✨' }
        ]
      },
      metric: { value: '18%', label: 'Revenue Lift', icon: '⚡' }
    },
    {
      name: 'WordPress',
      color: '#4F46E5',
      gradient: 'from-purple-500 via-indigo-600 to-purple-700',
      glowColor: 'rgba(79, 70, 229, 0.4)',
      icon: '🚀',
      before: {
        title: 'Before Babultech',
        items: [
          { text: 'Slow page loads (5+ seconds)', icon: '🐌' },
          { text: 'Security vulnerabilities & downtime', icon: '⚠️' },
          { text: 'Difficult content updates', icon: '😰' },
          { text: 'Poor mobile experience', icon: '📱' }
        ]
      },
      after: {
        title: 'After Babultech',
        items: [
          { text: 'Lightning-fast <1s load times', icon: '⚡' },
          { text: 'Enterprise security & 99.9% uptime', icon: '🛡️' },
          { text: 'Intuitive editorial workflows', icon: '✍️' },
          { text: 'Flawless mobile-first design', icon: '📱' }
        ]
      },
      metric: { value: '3-6w', label: 'Time to Value', icon: '🎯' }
    },
    {
      name: 'Full-Stack',
      color: '#0E9384',
      gradient: 'from-teal-500 via-emerald-600 to-green-600',
      glowColor: 'rgba(14, 147, 132, 0.4)',
      icon: '💻',
      before: {
        title: 'Before Babultech',
        items: [
          { text: 'Manual processes & spreadsheets', icon: '📋' },
          { text: 'No integration between systems', icon: '🔌' },
          { text: 'Limited scalability', icon: '📉' },
          { text: 'Hours spent on routine tasks', icon: '⏳' }
        ]
      },
      after: {
        title: 'After Babultech',
        items: [
          { text: 'Custom portal automation', icon: '🤖' },
          { text: 'Seamless system integrations', icon: '🔗' },
          { text: 'Built for enterprise scale', icon: '📈' },
          { text: 'Real-time data & workflows', icon: '⚡' }
        ]
      },
      metric: { value: '10x', label: 'Faster Processing', icon: '🚀' }
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [services.length]);

  useEffect(
    () => () => {
      if (pointerRaf.current !== null) {
        window.cancelAnimationFrame(pointerRaf.current);
      }
    },
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: `${12 + i * 11}%`,
        top: `${8 + (i % 4) * 22}%`,
        duration: 3.6 + (i % 3) * 0.8,
        delay: i * 0.18,
        size: i % 2 === 0 ? 'w-1 h-1' : 'w-1.5 h-1.5',
      })),
    []
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (pointerRaf.current !== null) {
      return;
    }

    pointerRaf.current = window.requestAnimationFrame(() => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      metricRotateY.set(x * 8);
      metricRotateX.set(-y * 8);
      panelRotateY.set(x * 4);
      pointerRaf.current = null;
    });
  };

  const currentService = services[currentIndex];

  return (
    <div 
      className="relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        metricRotateX.set(0);
        metricRotateY.set(0);
        panelRotateY.set(0);
      }}
    >
      {/* Animated Mesh Background */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
        <motion.div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: `${currentService.color}40` }}
          animate={{
            x: [0, 90, 0],
            y: [0, 35, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full blur-3xl"
          style={{ backgroundColor: `${currentService.color}30` }}
          animate={{
            x: [0, -70, 0],
            y: [0, -30, 0],
            scale: [1.05, 1, 1.05],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute ${particle.size} rounded-full`}
          style={{
            backgroundColor: currentService.color,
            left: particle.left,
            top: particle.top,
          }}
          animate={{
            y: [0, -24, 0],
            opacity: [0.1, 0.45, 0.1],
            scale: [0.9, 1.2, 0.9],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
          }}
        />
      ))}

      {/* Service Indicators with 3D Effect */}
      <div className="flex justify-center gap-3 mb-10 relative z-10 px-2">
        {services.map((service, idx) => (
          <motion.button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className="relative px-6 py-3 rounded-2xl text-sm font-bold transition-all duration-500 overflow-hidden group"
            style={{
              backgroundColor: idx === currentIndex ? service.color : 'rgba(255,255,255,0.08)',
              color: 'white',
              boxShadow: idx === currentIndex ? `0 10px 30px ${service.glowColor}` : 'none',
              transform: idx === currentIndex ? 'translateY(-2px)' : 'translateY(0)',
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Shimmer Effect */}
            {idx === currentIndex && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            )}
            
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-lg">{service.icon}</span>
              {service.name}
            </span>
            
            {/* Progress Bar */}
            {idx === currentIndex && (
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-white/60 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 6, ease: 'linear' }}
              />
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotateX: -10 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Hero Metric Card with 3D Transform */}
          <motion.div
            initial={{ opacity: 0, y: -30, rotateX: -20 }}
            animate={{ 
              opacity: 1, 
              y: 0,
            }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className={`relative bg-gradient-to-br ${currentService.gradient} p-8 rounded-3xl mb-8 text-white overflow-hidden group`}
            style={{ 
              transformStyle: 'preserve-3d',
              boxShadow: `0 30px 70px -18px ${currentService.glowColor}`,
              border: '1px solid rgba(255, 255, 255, 0.22)',
              rotateX: metricRotateX,
              rotateY: metricRotateY,
              willChange: 'transform',
            }}
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <motion.div
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                  backgroundSize: '30px 30px',
                }}
                animate={{ 
                  x: [0, 30, 0],
                  y: [0, 30, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </div>

            {/* Glowing Edge */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative flex items-center justify-between">
              <div className="flex-1">
                <motion.div 
                  className="text-6xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/70"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {currentService.metric.value}
                </motion.div>
                <div className="text-white/90 text-lg font-semibold">{currentService.metric.label}</div>
              </div>
              <motion.div 
                className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md relative overflow-hidden"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-5xl">{currentService.metric.icon}</span>
                <motion.div
                  className="absolute inset-0 bg-white/10"
                  animate={{ 
                    clipPath: [
                      'circle(0% at 50% 50%)',
                      'circle(100% at 50% 50%)',
                      'circle(0% at 50% 50%)',
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
              </motion.div>
            </div>

            {/* Floating Orbs */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-20 h-20 rounded-full bg-white/10 blur-xl"
                style={{
                  left: `${20 + i * 30}%`,
                  top: `${30 + i * 20}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 4 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Before/After Cards with Advanced Effects */}
          <div className="grid grid-cols-2 gap-6 relative">
            {/* Central Transformation Indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -180 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1, type: "spring", damping: 10 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <motion.div 
                className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-2xl"
                style={{ 
                  backgroundColor: currentService.color,
                  boxShadow: `0 0 40px ${currentService.glowColor}, 0 0 80px ${currentService.glowColor}`,
                }}
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity }
                }}
              >
                <ArrowRight className="w-8 h-8 text-white" />
                
                {/* Pulsing Ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-4 border-white/40"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </motion.div>

            {/* Before Card - Problem State */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotateY: -20 }}
              animate={{ 
                opacity: 1, 
                x: 0,
              }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative group perspective-1000"
              style={{ transformStyle: 'preserve-3d', rotateY: beforeRotateY, willChange: 'transform' }}
            >
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-br from-red-500/30 to-orange-500/30 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-7 border border-white/10 hover:border-red-400/30 transition-all duration-500 h-full overflow-hidden">
                {/* Animated Corner Accent */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Header */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <motion.div 
                    className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center backdrop-blur-sm relative overflow-hidden"
                    whileHover={{ rotate: -5, scale: 1.1 }}
                  >
                    <X className="w-6 h-6 text-red-400" />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-red-400/20 to-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                  <h3 className="font-black text-white text-xl tracking-tight">{currentService.before.title}</h3>
                </div>

                {/* Problem List */}
                <ul className="space-y-4 relative z-10">
                  {currentService.before.items.slice(0, 3).map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="flex items-start gap-3 group/item"
                    >
                      <motion.div 
                        className="w-8 h-8 bg-red-500/20 rounded-xl flex items-center justify-center flex-shrink-0"
                        whileHover={{ scale: 1.2, rotate: 5 }}
                      >
                        <span className="text-lg">{item.icon}</span>
                      </motion.div>
                      <span className="text-sm text-gray-300 group-hover/item:text-white transition-colors leading-relaxed pt-1">
                        {item.text}
                      </span>
                    </motion.li>
                  ))}
                </ul>

                {/* Distressed Pattern Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
              </div>
            </motion.div>

            {/* After Card - Solution State */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotateY: 20 }}
              animate={{ 
                opacity: 1, 
                x: 0,
              }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="relative group perspective-1000"
              style={{ transformStyle: 'preserve-3d', rotateY: panelRotateY, willChange: 'transform' }}
            >
              {/* Multi-layer Glow */}
              <div 
                className="absolute -inset-1 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ 
                  background: `linear-gradient(135deg, ${currentService.color}60, ${currentService.color}30)`,
                }}
              />
              <div 
                className="absolute -inset-2 rounded-3xl blur-3xl opacity-30"
                style={{ 
                  background: `radial-gradient(circle, ${currentService.color}40, transparent)`,
                }}
              />
              
              <motion.div 
                className="relative backdrop-blur-md rounded-3xl p-7 border-2 transition-all duration-500 h-full overflow-hidden"
                style={{ 
                  backgroundColor: `${currentService.color}15`,
                  borderColor: `${currentService.color}80`,
                }}
                whileHover={{ scale: 1.02 }}
              >
                {/* Animated Gradient Overlay */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background: `linear-gradient(135deg, ${currentService.color}20, transparent)`,
                  }}
                  animate={{ 
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                />

                {/* Success Badge */}
                <motion.div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.8, type: "spring" }}
                >
                  ✨ Optimized
                </motion.div>

                {/* Header */}
                <div className="flex items-center gap-3 mb-6 relative z-10">
                  <motion.div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-sm relative overflow-hidden"
                    style={{ backgroundColor: `${currentService.color}40` }}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                  >
                    <Check className="w-6 h-6" style={{ color: currentService.color }} />
                    <motion.div
                      className="absolute inset-0"
                      style={{ backgroundColor: `${currentService.color}20` }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                  <h3 className="font-black text-white text-xl tracking-tight">{currentService.after.title}</h3>
                </div>

                {/* Solution List */}
                <ul className="space-y-4 relative z-10">
                  {currentService.after.items.slice(0, 3).map((item, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + idx * 0.1 }}
                      className="flex items-start gap-3 group/item relative"
                    >
                      <motion.div 
                        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg relative overflow-hidden"
                        style={{ backgroundColor: `${currentService.color}40` }}
                        whileHover={{ scale: 1.2, rotate: -5 }}
                      >
                        <span className="text-lg relative z-10">{item.icon}</span>
                        <motion.div
                          className="absolute inset-0"
                          style={{ backgroundColor: `${currentService.color}30` }}
                          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      </motion.div>
                      <motion.span 
                        className="text-sm text-white font-semibold leading-relaxed pt-1"
                        whileHover={{ x: 3 }}
                      >
                        {item.text}
                      </motion.span>

                      {/* Hover Glow */}
                      <motion.div
                        className="absolute inset-0 rounded-lg opacity-0 group-hover/item:opacity-100 transition-opacity pointer-events-none"
                        style={{ 
                          background: `linear-gradient(90deg, transparent, ${currentService.color}10, transparent)`,
                        }}
                      />
                    </motion.li>
                  ))}
                </ul>

                {/* Success Pattern Overlay */}
                <div className="absolute bottom-0 right-0 w-32 h-32 opacity-20">
                  <motion.div
                    className="w-full h-full"
                    style={{
                      backgroundImage: `radial-gradient(circle, ${currentService.color} 1px, transparent 1px)`,
                      backgroundSize: '15px 15px',
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Bottom Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-8 grid grid-cols-3 gap-4"
          >
            {[
              { label: 'Projects', value: '50+' },
              { label: 'Client Rating', value: '4.9/5' },
              { label: 'Success Rate', value: '100%' }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 text-center border border-white/10"
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderColor: currentService.color,
                }}
              >
                <div className="text-2xl font-bold" style={{ color: currentService.color }}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Bottom Tagline with Typing Effect */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-center mt-8"
      >
        <motion.p 
          className="text-sm font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-white"
          animate={{ 
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 5, repeat: Infinity }}
          style={{ backgroundSize: '200% auto' }}
        >
          ✨ Real transformation. Real results. Real clients. ✨
        </motion.p>
      </motion.div>
    </div>
  );
}

export function HomePage() {
  const [activeIndustry, setActiveIndustry] = useState<null | {
    title: string;
    description: string;
    points: string[];
  }>(null);

  const partners = [
    { name: 'AWS', logo: 'https://cdn.simpleicons.org/amazonwebservices/232F3E' },
    { name: 'Salesforce', logo: 'https://cdn.simpleicons.org/salesforce/00A1E0' },
    { name: 'Google Cloud', logo: 'https://cdn.simpleicons.org/googlecloud/4285F4' },
    { name: 'Apple', logo: 'https://cdn.simpleicons.org/apple/111827' },
    { name: 'Microsoft', logo: 'https://cdn.simpleicons.org/microsoft/5E5E5E' },
    { name: 'Shopify', logo: 'https://cdn.simpleicons.org/shopify/95BF47' },
  ];
  const partnerLoop = [...partners, ...partners];

  const industries = [
    {
      title: 'Banking & Finance Services',
      icon: Landmark,
      description: 'Secure and compliant systems for faster customer onboarding, risk controls, and reporting.',
      points: ['Workflow automation', 'Audit-ready architecture', 'Secure integrations'],
    },
    {
      title: 'Retail & eCommerce',
      icon: ShoppingCart,
      description: 'Unified commerce operations with real-time inventory, CRM, and order visibility.',
      points: ['Order automation', 'Customer lifecycle tracking', 'Platform integrations'],
    },
    {
      title: 'Technical Education & Research',
      icon: GraduationCap,
      description: 'Scalable portals and content systems for institutions, research teams, and learning operations.',
      points: ['Learning platform architecture', 'Data visibility', 'Role-based access'],
    },
    {
      title: 'Insurance',
      icon: ShieldCheck,
      description: 'Operational systems for claims, underwriting workflows, and compliance-heavy data handling.',
      points: ['Claims process optimization', 'Secure document workflows', 'Policy ops visibility'],
    },
    {
      title: 'Manufacturing',
      icon: Factory,
      description: 'Revenue and operations modernization for complex quote-to-cash and sales enablement cycles.',
      points: ['Quote cycle reduction', 'ERP/CRM sync', 'Pipeline intelligence'],
    },
    {
      title: 'Digital & AI Native',
      icon: Bot,
      description: 'High-velocity product and data infrastructure for digital-first and AI-driven businesses.',
      points: ['Scalable APIs', 'Automation pipelines', 'Analytics architecture'],
    },
  ];

  useEffect(() => {
    if (!activeIndustry) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndustry(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndustry]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative mt-20 md:mt-24 min-h-[calc(100svh-3.5rem)] md:min-h-[calc(100svh-4rem)] bg-gradient-to-br from-[var(--color-navy)] via-[#143f67] to-[#102a44] text-white overflow-visible">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utb3BhY2l0eT0iLjA1IiBzdHJva2Utd2lkdGg9IjIiLz48L2c+PC9zdmc+')] opacity-10"></div>
        <div className="pointer-events-none absolute -top-28 -left-20 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl"></div>

        <div className="relative h-full w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-full grid grid-cols-1 xl:grid-cols-2 gap-8 xl:gap-12 items-center">
            <AnimatedSection>
              <div className="text-center md:text-left">
                <h1 className="mx-auto max-w-2xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl xl:mx-0 xl:text-7xl">
                  <span className="block">We Fix Broken Revenue Systems</span>
                  <span className="mt-3 block text-xl sm:text-2xl md:text-3xl font-medium bg-gradient-to-r from-cyan-200 to-blue-100 bg-clip-text text-transparent">
                    for Scaling B2B Enterprises
                  </span>
                </h1>
                <p className="mx-auto xl:mx-0 mt-4 max-w-2xl text-base md:text-lg text-blue-100/90 leading-relaxed">
                  We architect Salesforce, custom, and CMS platforms that eliminate operational bottlenecks and unlock measurable revenue growth.
                </p>
                <div className="mt-5">
                  <Link
                    to="/book-consultation"
                    className="inline-flex items-center justify-center space-x-2 rounded-xl border border-emerald-300/30 bg-[var(--color-consultation)] px-5 py-3 text-sm md:text-base font-medium text-white no-underline shadow-lg shadow-emerald-900/20 transition-transform hover:-translate-y-0.5 hover:bg-[#15803d]"
                  >
                    <span>Schedule Architecture Review</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="hidden xl:block w-full max-w-[520px] xl:justify-self-end mt-4 rounded-3xl overflow-hidden">
                <BeforeAfterShowcase />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 md:py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12 md:mb-14">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">Our Partners</p>
              <h2 className="text-2xl md:text-3xl font-bold text-[var(--color-navy)]">Trusted Technology Ecosystem</h2>
              <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">Certified implementation and integration expertise across leading enterprise platforms.</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-3xl border border-gray-300 bg-white p-6 md:p-8 shadow-sm overflow-hidden">
              <motion.div
                className="flex w-max gap-3 md:gap-4"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
              >
                {partnerLoop.map((partner, index) => (
                  <div
                    key={`${partner.name}-${index}`}
                    className="rounded-2xl border border-gray-200 bg-white h-20 md:h-24 px-4 md:px-5 flex items-center justify-center gap-3 min-w-[210px]"
                    aria-label={partner.name}
                  >
                    <img
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="w-8 h-8 md:w-9 md:h-9 object-contain"
                    />
                    <span className="text-sm md:text-base font-semibold text-[var(--color-navy)] whitespace-nowrap">{partner.name}</span>
                  </div>
                ))}
              </motion.div>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {['SOC 2 Aligned', 'Enterprise Security Standards', 'Integration-First Delivery'].map((badge) => (
                <span key={badge} className="px-4 py-2 rounded-full text-xs md:text-sm font-semibold border border-gray-300 bg-white text-[var(--color-navy)] shadow-sm">{badge}</span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-18 md:py-24 bg-[var(--color-soft-bg)] border-b border-gray-200 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-10 md:mb-12">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">
                Industries We Serve
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)]">
                Find the Right Solution for Your Industry
              </h2>
              <p className="mt-3 text-base md:text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Tailored implementation patterns for regulated, complex, and high-growth sectors.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 lg:gap-5 relative z-10">
              <div className="lg:col-span-2 rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-cyan-50 p-8 shadow-sm min-h-[280px] flex flex-col justify-between">
                <div>
                  <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-navy)]/70 mb-4">What We Offer</p>
                  <h3 className="text-4xl md:text-5xl font-semibold text-[var(--color-navy)] leading-tight tracking-tight">
                    Industry-Specific Revenue Systems
                  </h3>
                </div>
                <p className="text-lg text-[var(--color-text)] mt-10">
                  Click any industry card to view tailored architecture and delivery priorities.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {industries.map((industry) => (
                  <button
                    key={industry.title}
                    type="button"
                    onClick={() => setActiveIndustry(industry)}
                    className="text-left rounded-3xl border border-blue-100 bg-white/90 backdrop-blur-sm p-6 min-h-[190px] hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-5">
                      <industry.icon className="w-7 h-7 text-indigo-500" />
                    </div>
                    <h4 className="text-2xl font-semibold text-slate-800 leading-tight mb-6">{industry.title}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[var(--color-text-muted)]">View Details</span>
                      <ArrowRight className="w-6 h-6 text-indigo-500 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <AnimatePresence>
        {activeIndustry && (
          <motion.div
            className="fixed inset-0 z-[70] bg-black/45 backdrop-blur-[1px] p-4 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndustry(null)}
          >
            <motion.div
              className="w-full max-w-2xl rounded-3xl bg-white border border-blue-100 p-6 md:p-8 shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-navy)] leading-tight">
                  {activeIndustry.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveIndustry(null)}
                  className="w-9 h-9 rounded-lg border border-blue-100 hover:border-indigo-200 hover:bg-indigo-50 flex items-center justify-center"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>
              <p className="text-[var(--color-text)] text-lg leading-relaxed mb-5">
                {activeIndustry.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeIndustry.points.map((point) => (
                  <div key={point} className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-medium text-slate-700">
                    {point}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Services</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">Outcome-driven delivery across CRM, product platforms, and digital infrastructure.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <ServiceCard
                title="Enterprise Salesforce Re-Architecture"
                description="Design and implementation for enterprise Salesforce ecosystems with integration, governance, and lifecycle optimization."
                icon={Cloud}
                outcomes={[
                  'Reduce sales cycle time by up to 40%',
                  'Eliminate repetitive manual pipeline operations',
                  'Consolidate fragmented revenue ops into one source of truth',
                ]}
                capabilities={[
                  'Custom objects & automation flows',
                  'Third-party integrations (ERP, marketing tools)',
                  'Security & permissions architecture',
                ]}
                caseStudyLink="/case-studies/salesforce-manufacturing"
                detailLink="/services/salesforce"
                accentColor="#1B66E3"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <ServiceCard
                title="Custom Revenue Infrastructure"
                description="Custom enterprise applications and API systems designed for reliability, speed, and measurable operational gain."
                icon={Code}
                outcomes={[
                  'Replace spreadsheet-heavy workflows with automation',
                  'Ship production-ready portals in 8-12 weeks',
                  'Scale architecture without re-platforming every year',
                ]}
                capabilities={[
                  'React, Node.js, Python stacks',
                  'RESTful & GraphQL APIs',
                  'AWS/Azure deployment & CI/CD',
                ]}
                caseStudyLink="/case-studies/healthcare-portal"
                detailLink="/services/fullstack"
                accentColor="#0E9384"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <ServiceCard
                title="High-Performance CMS Architecture"
                description="High-performance WordPress and headless content systems for teams that need speed, security, and control."
                icon={Workflow}
                outcomes={[
                  'Achieve Core Web Vitals scores above 90',
                  'Empower internal teams with frictionless publishing workflows',
                  'Reduce platform risk with hardened hosting and governance',
                ]}
                capabilities={[
                  'Custom block patterns & Gutenberg',
                  'Headless WordPress architectures',
                  'Performance optimization & CDN',
                ]}
                caseStudyLink="/case-studies/media-platform"
                detailLink="/services/wordpress"
                accentColor="#4F46E5"
              />
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <div className="text-center mt-12">
              <Link to="/services" className="inline-flex items-center space-x-2 text-[var(--color-navy)] hover:underline text-lg font-medium no-underline">
                <span>See all services</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Results That Move Revenue</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">ROI, time-to-value, and measurable deltas across enterprise delivery.</p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <article className="mb-10 rounded-2xl overflow-hidden border border-[#1B66E3]/30 bg-gradient-to-br from-[#173a66] via-[#154e86] to-[#1B66E3] text-white shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 md:p-10">
                  <p className="text-xs uppercase tracking-[0.18em] text-blue-100 mb-3">Featured Transformation</p>
                  <p className="text-sm font-semibold text-cyan-100 mb-2">Manufacturing - Sales Transformation</p>
                  <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-4">
                    <span className="block text-7xl md:text-8xl font-black leading-none">75%</span>
                    <span className="block mt-2">Reduction in Manual Processing</span>
                  </h3>
                  <p className="text-blue-100 text-lg mb-6">Delivered in 3 weeks for a manufacturing sales organization without system downtime.</p>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { value: '75%', label: 'Faster Quotes' },
                      { value: '3 Weeks', label: 'Time to Value' },
                      { value: '18%', label: 'Revenue Lift' },
                    ].map((metric) => (
                      <div key={metric.label} className="rounded-xl bg-white/10 border border-white/20 px-3 py-3 text-center">
                        <div className="text-2xl font-black">{metric.value}</div>
                        <div className="text-xs text-blue-100">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                  <Link to="/case-studies/salesforce-manufacturing" className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white text-[#0f3764] rounded-lg hover:bg-blue-50 transition-colors no-underline font-semibold">
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="min-h-[280px] lg:min-h-full bg-[url('https://images.unsplash.com/photo-1770200395451-58bbe896a57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200')] bg-cover bg-center relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f2f53]/70 via-[#0f2f53]/20 to-transparent"></div>
                </div>
              </div>
            </article>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimatedSection delay={0.2}>
              <CaseStudyCard
                id="healthcare-portal"
                client="Healthcare Services Provider"
                title="Custom Patient Portal & Scheduling System"
                problem="Legacy system causing appointment booking delays, poor mobile experience, and limited integration with existing EMR."
                services={['Full-Stack']}
                metrics={[
                  { value: '92%', label: 'User Satisfaction' },
                  { value: '10 Weeks', label: 'Time to Launch' },
                  { value: '45%', label: 'More Bookings' },
                ]}
                imageUrl="https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                accentColor="#0E9384"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <CaseStudyCard
                id="media-platform"
                client="Digital Media Publisher"
                title="High-Performance WordPress Content Platform"
                problem="Slow page loads hurting SEO and reader engagement while editorial teams struggled with complex workflows."
                services={['WordPress']}
                metrics={[
                  { value: '95', label: 'Lighthouse Score' },
                  { value: '2.1s', label: 'Load Time' },
                  { value: '35%', label: 'More Engagement' },
                ]}
                imageUrl="https://images.unsplash.com/photo-1649698145660-d30f91023b52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                accentColor="#4F46E5"
              />
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <div className="text-center">
              <Link to="/case-studies" className="inline-flex items-center space-x-2 px-8 py-4 bg-[var(--color-navy)] text-white rounded-lg hover:bg-[#152d4a] transition-colors no-underline text-lg font-medium">
                <span>View All Case Studies</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* How We Work Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">Governance-first delivery designed to reduce implementation risk and accelerate time-to-value.</p>
              <p className="mt-4 text-sm md:text-base font-semibold tracking-[0.08em] uppercase text-[var(--color-navy)]">Our Governance-First Delivery Model</p>
            </div>
          </AnimatedSection>

          <div className="mb-8 flex flex-wrap gap-3 justify-center">
            {['Typical timeline: 6-12 weeks', 'Risk register + mitigation plan', 'Weekly governance checkpoints'].map((pill) => (
              <span key={pill} className="px-4 py-2 rounded-full border border-gray-200 bg-gray-50 text-sm font-semibold text-[var(--color-navy)]">{pill}</span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Audit', timing: 'Week 1', description: 'Current-state workflows, constraints, and bottlenecks mapped with baseline KPI capture before build starts.' },
              { step: '02', title: 'Architecture', timing: 'Week 2', description: 'Reference architecture, integration contracts, security controls, and a milestone plan with explicit risk ownership.' },
              { step: '03', title: 'Build', timing: 'Weeks 3-6', description: 'Incremental release cycles with weekly demos, QA gates, and stakeholder reviews to prevent late-stage surprises.' },
              { step: '04', title: 'Optimize', timing: 'Ongoing', description: 'Launch hardening, training, adoption telemetry, and post-launch optimization tied directly to business KPIs.' },
            ].map((phase, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="relative h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-shadow">
                  <div className="text-sm font-bold text-[var(--color-navy)]/45 mb-3">Step {phase.step}</div>
                  <h3 className="text-2xl font-bold mb-3 text-[var(--color-navy)]">{phase.title}</h3>
                  <p className="text-sm font-semibold text-[var(--color-navy)] mb-2">{phase.timing}</p>
                  <p className="text-[var(--color-text-muted)] leading-relaxed">{phase.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-[#102b47] to-[#173b61] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Mid-Market and Enterprise Clients Choose Babultech</h2>
              <div className="space-y-4">
                {[
                  'We speak your language: business outcomes first, technical details when needed.',
                  'Transparent pricing with fixed-scope commitments and no surprise invoices.',
                  'Enterprise-grade security and compliance (SOC 2, WCAG 2.2 AA).',
                  'Dedicated project manager and weekly check-ins for full delivery visibility.',
                  'Post-launch support included: we are accountable for what we build.',
                ].map((point, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-300 flex-shrink-0 mt-1" />
                    <p className="text-lg text-blue-50">{point}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-8 md:p-10 rounded-2xl shadow-2xl text-white">
                <p className="text-xs uppercase tracking-[0.16em] text-blue-200 mb-4">Proof You Can Defend in the Boardroom</p>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: TrendingUp, value: '18%', label: 'Avg Revenue Lift' },
                    { icon: Users, value: '50+', label: 'Projects Delivered' },
                    { icon: Star, value: '4.9/5', label: 'Client Rating' },
                    { icon: Award, value: '100%', label: 'On-Time Delivery' },
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <stat.icon className="w-8 h-8 text-cyan-200 mx-auto mb-2" />
                      <div className="text-4xl font-black mb-1">{stat.value}</div>
                      <div className="text-sm text-blue-200">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stop Losing Revenue to Broken Systems</h2>
            <p className="text-xl text-gray-200 mb-8">Schedule a 30-minute Architecture Review.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-consultation" className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium shadow-lg shadow-emerald-900/20">
                <span>Schedule Architecture Review</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/case-studies" className="inline-flex items-center justify-center space-x-2 px-8 py-4 border border-white/30 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors no-underline text-lg font-medium">
                <span>See Case Studies</span>
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['SOC 2 aligned practices', 'WCAG 2.2 AA delivery', 'Enterprise-grade change management'].map((item) => (
                <span key={item} className="px-4 py-2 rounded-full border border-white/20 bg-white/10 text-sm text-gray-100">{item}</span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
