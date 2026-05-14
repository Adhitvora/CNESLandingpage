import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { Infinity, Briefcase, RefreshCw, BookOpen, HeartPulse,Brain,TrendingUp, ShieldCheck, Star, Award, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';
import cnesLogo from '../../assets/Logo.png';
import erepsLogo from '../../assets/Logo/EREPS-logo-fc.png';
import speflLogo from '../../assets/Logo/Sport and Fitness.webp';
import europeActiveLogo from '../../assets/Logo/european Active.webp';
import europeActiveStandardsLogo from '../../assets/Logo/european standards europe active.webp';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import fwpilogo from '../../assets/Logo/FWPI-logo.png';
import acelogo from '../../assets/Logo/ACE-Logo.png';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const benefits = [
  {
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    title: "Job Assurance Guarantee",
    short: "Secure Your Career",
    description: "Start your career with confidence. We provide job placement support with guaranteed opportunities for eligible candidates across India.",
    bullets: ["100% Placement Assistance", "Top Gym Partners", "Career Mentorship"],
    frontBullets: ["Placement Desk", "Interview Support"],
    metric: "100%",
    proof: "Career-backed pathway",
    brand: {
      logo: cnesLogo,
      name: "CNES",
      className: "max-h-7 max-w-[84px] opacity-95"
    },
    isPrimary: true
  },
  {
    icon: <Globe className="w-8 h-8 text-primary" />,
    title: "EREPS Membership",
    short: "Global Recognition",
    description: "Europe's most trusted registry for fitness professionals. Open doors to a global career.",
    bullets: ["International Recognition", "Global Job Access", "Elite Status"],
    frontBullets: ["Registry Access", "EuropeActive Network"],
    metric: "40+",
    proof: "International mobility",
    brand: {
      logo: erepsLogo,
      name: "EREPS",
      className: "max-h-9 max-w-[124px]",
       lightPlate: true
    },
    isPrimary: true
  },
  {
    icon: <Award className="w-8 h-8 text-primary" />,
    title: "Government Certified",
    short: "SPEFL-SC Endorsement",
    description: "Earn an additional government-recognized certification by SPEFL-SC, adding strong credibility in the Indian fitness industry.",
    bullets: ["Govt. Verification", "Enhanced Credibility", "Exclusive Advantage"],
    frontBullets: ["Sector Skill Council", "India Credibility"],
    metric: "Govt.",
    proof: "Skill council alignment",
    brand: {
      logo: speflLogo,
      name: "SPEFL-SC",
      className: "max-h-11 max-w-[132px]",
      lightPlate: true
    },
    isPrimary: true
  },
  {
    icon: <Infinity className="w-8 h-8 text-primary" />,
    title: "Unlimited Retakes",
    short: "Pass Guarantee",
    description: "We stand behind your success. Get unlimited exam retakes after course completion, ensuring you pass without extra fees.",
    bullets: ["No Hidden Exam Fees", "Stress-Free Testing", "Focus on Learning"],
    frontBullets: ["No Extra Exam Fee", "Pass Support"],
    metric: "Unlimited",
    proof: "Student-first assessment",
    brand: {
      logo: cnesLogo,
      name: "CNES",
      className: "max-h-7 max-w-[84px] opacity-95"
    }
  },
  {
    icon: <RefreshCw className="w-8 h-8 text-primary" />,
    title: "Free Recertification",
    short: "Stay Ahead. For Free.",
    description: "Your certification remains valid for 4 years, with your first recertification absolutely free.",
    bullets: ["4-Year Validity", "1st Renewal Free", "Save Money"],
    frontBullets: ["4-Year Validity", "First Renewal Free"],
    metric: "4 Yr",
    proof: "Long-term credential value",
    brand: {
      logo: cnesLogo,
      name: "CNES",
      className: "max-h-7 max-w-[84px] opacity-95"
    }
  },
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    title: "Free Digital Textbook",
    short: "Science-Based Curriculum",
    description: "Get instant access to our complete course textbook in PDF format, with no additional charges and no hidden costs.",
    bullets: ["Lifetime Access", "Comprehensive Content", "Always Updated"],
    frontBullets: ["PDF Textbook", "Updated Learning"],
    metric: "Free",
    proof: "Study-ready resources",
    brand: {
      logo: cnesLogo,
      name: "CNES",
      className: "max-h-7 max-w-[84px] opacity-95"
    }
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-primary" />,
    title: "Free CPR/AED Cert",
    short: "Save Lives",
    description: "Enhance your professional credibility with a complimentary online CPR/AED certification, a must-have for every trainer.",
    bullets: ["Essential Skill", "Boosts Resume", "Online Delivery"],
    frontBullets: ["Emergency Ready", "Resume Booster"],
    metric: "CPR",
    proof: "Client safety signal",
    brand: {
      logo: cnesLogo,
      name: "CNES",
      className: "max-h-7 max-w-[84px] opacity-95"
    }
  },
  {
    icon: <Star className="w-8 h-8 text-primary" />,
    title: "ACE Approved Cert",
    short: "Global Standard",
    description: "Boost your global profile with an internationally recognized ACE-approved certification included at no extra cost.",
    bullets: ["Global Prestige", "CEU Credits", "Industry Standard"],
    frontBullets: ["CEU Advantage", "Global Standard"],
    metric: "ACE",
    proof: "International education value",
     brand: {
      logo: acelogo,
      name: "ACE",
      className: "max-h-7 max-w-[84px] opacity-95",
       lightPlate: true
    },
    
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "FWPI Membership",
    short: "Professional Identity",
    description: "Get your membership certificate, personal mini website and professional ID card, enhancing your professional presence.",
    bullets: ["Mini Website", "Professional ID Card", "Networking"],
    frontBullets: ["Mini Website", "Professional ID"],
    metric: "FWPI",
    proof: "Professional identity layer",
    brand: {
      logo: fwpilogo,
      name: "FWPI",
      className: "max-h-7 max-w-[84px] opacity-95"
    }
  }
];

const accreditationLogos = [
  {
    name: 'CNES',
    src: cnesLogo,
    alt: 'CNES logo',
    theme: 'dark',
    className: 'max-h-[72%] max-w-[80%]'
  },
  {
    name: 'EREPS',
    src: erepsLogo,
    alt: 'EREPS logo',
    theme: 'light',
    className: 'max-h-[76%] max-w-[84%]'
  },
  {
    name: 'EuropeActive',
    src: europeActiveLogo,
    alt: 'EuropeActive logo',
    theme: 'light',
    className: 'max-h-[72%] max-w-[84%]'
  },
  {
    name: 'EuropeActive Standards',
    src: europeActiveStandardsLogo,
    alt: 'EuropeActive Standards logo',
    theme: 'light',
    className: 'max-h-[72%] max-w-[84%]'
  },
  {
    name: 'SPEFL-SC',
    src: speflLogo,
    alt: 'SPEFL-SC logo',
    theme: 'light',
    className: 'max-h-[78%] max-w-[86%]'
  },
  {
    name: 'ACE',
    src: acelogo,
    alt: 'ACE logo',
    theme: 'light',
    className: 'max-h-[68%] max-w-[78%]'
  },
  {
    name: 'FWPI',
    src: fwpilogo,
    alt: 'FWPI logo',
    theme: 'dark',
    className: 'max-h-[68%] max-w-[78%]'
  }
];

const logoSurfaceThemes = {
  dark: {
    baseClassName: 'bg-[linear-gradient(135deg,#020617,#071126,#0A1930)]',
    topGlowClassName: 'bg-[radial-gradient(circle_at_50%_16%,rgba(255,255,255,0.16),rgba(255,255,255,0.02)_34%,rgba(255,255,255,0)_62%)]',
    bottomGlowClassName: 'bg-[radial-gradient(circle_at_50%_84%,rgba(212,175,55,0.18),rgba(212,175,55,0.04)_34%,rgba(212,175,55,0)_56%)]',
    shadowClassName: 'shadow-[inset_0_18px_32px_rgba(255,255,255,0.06),inset_0_-18px_30px_rgba(0,0,0,0.34)]',
    ringClassName: 'border-white/10'
  },
  light: {
    baseClassName: 'bg-[linear-gradient(135deg,#FFFFFF,#FFFFFF,#FFFFFF)]',
    topGlowClassName: 'bg-[radial-gradient(circle_at_50%_16%,rgba(255,255,255,0.88),rgba(255,255,255,0.14)_34%,rgba(255,255,255,0)_62%)]',
    bottomGlowClassName: 'bg-[radial-gradient(circle_at_50%_84%,rgba(212,175,55,0.14),rgba(212,175,55,0.04)_34%,rgba(212,175,55,0)_56%)]',
    shadowClassName: 'shadow-[inset_0_18px_32px_rgba(255,255,255,0.24),inset_0_-18px_30px_rgba(12,18,28,0.12)]',
    ringClassName: 'border-primary/18'
  }
};

// Flip Card Component
const FlipCard = ({ benefit }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const frontBullets = benefit.frontBullets || benefit.bullets.slice(0, 2);
  const supportText = benefit.description.length > 112
    ? `${benefit.description.slice(0, 112).trim()}...`
    : benefit.description;

  return (
    <div 
      className="w-full h-[420px] sm:h-[360px] lg:h-[372px] perspective-1000 group cursor-pointer"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`w-full h-full relative preserve-3d transition-transform duration-700 ease-out ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front */}
        <div className={`absolute inset-0 backface-hidden rounded-2xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden border transition-all duration-500 ${benefit.isPrimary ? 'border-primary/24 bg-[#091525] shadow-[0_18px_42px_rgba(2,8,18,0.34)]' : 'border-white/10 bg-[#0A1323] shadow-[0_16px_36px_rgba(2,8,18,0.3)] hover:border-primary/20'}`}>
          <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.055),transparent_42%,rgba(212,175,55,0.055))]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
          
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className={`flex h-12 min-w-0 flex-1 items-center rounded-xl border px-3 ${benefit.brand?.lightPlate ? 'border-[#D4AF37]/20 bg-white/100 shadow-sm' : 'border-white/10 bg-white/[0.04]'}`}>
              {benefit.brand?.logo ? (
                <img
                  src={benefit.brand.logo}
                  alt={`${benefit.brand.name} logo`}
                  className={`w-full object-contain ${benefit.brand.className}`}
                />
              ) : (
                <span className={`font-semibold uppercase text-primary ${benefit.brand?.className || 'text-xs tracking-[0.16em]'}`}>
                  {benefit.brand?.name}
                </span>
              )}
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/[0.08] text-primary transition-colors duration-500 group-hover:bg-primary/[0.12]">
              {benefit.icon}
            </div>
          </div>

          <div className="relative z-10">
            <div className="mb-4 h-px w-14 bg-primary/45" />
            <div className="mb-3 flex items-center gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-light/75">{benefit.proof}</span>
            </div>
            <h3 className="font-display mb-3 max-w-[18rem] text-[1.45rem] font-semibold leading-[1.04] tracking-[0.005em] text-white sm:text-[1.65rem]">
              {benefit.title}
            </h3>
            <p className="max-w-[18.5rem] text-[13px] leading-6 text-gray-400 sm:text-sm">{supportText}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {frontBullets.map((bullet) => (
                <span key={bullet} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-gray-300">
                  {bullet}
                </span>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-primary-light/75">View details</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/25 bg-white/[0.03] text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:border-primary/40 group-hover:bg-primary/10">
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-primary/18 bg-[#091525] p-5 shadow-[0_18px_42px_rgba(2,8,18,0.34)] sm:p-6 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(255,255,255,0.055),transparent_44%,rgba(212,175,55,0.045))]" />
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
          <div className="relative z-10">
            <div className="mb-5 border-b border-white/10 pb-4">
              <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-light/75">
                Benefit detail
              </span>
              <h3 className="font-display max-w-[18rem] text-[1.45rem] font-semibold leading-[1.04] tracking-[0.005em] text-white">
                {benefit.title}
              </h3>
            </div>
            <p className="mb-5 max-w-[19rem] text-sm leading-6 text-gray-300/90">
              {benefit.description}
            </p>
            <ul className="space-y-3.5">
              {benefit.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[13px] font-medium leading-5 text-gray-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-primary-light/75">Included with CNES-CPT</span>
            <ArrowRight className="h-4 w-4 text-primary" />
          </div>
        </div>

      </div>
    </div>
  );
};

const RotatingLogoShowcase = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % accreditationLogos.length);
    }, 3800);

    return () => window.clearInterval(timer);
  }, []);

  const activeLogo = accreditationLogos[activeIndex];
  const activeSurface = logoSurfaceThemes[activeLogo.theme];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative flex h-56 w-56 items-center justify-center sm:h-72 sm:w-72 lg:h-[22rem] lg:w-[22rem]"
    >
      <div className="absolute inset-0 rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03),rgba(255,255,255,0)_60%)] shadow-[0_24px_70px_rgba(0,0,0,0.24)]" />
      <div className="absolute inset-[5.5%] rounded-full border border-primary/18 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.06),rgba(212,175,55,0)_68%)]" />
      <div className="absolute inset-[12%] rounded-full border border-primary/28 shadow-[0_26px_66px_rgba(212,175,55,0.14),inset_0_1px_0_rgba(255,255,255,0.04)]" />
      <div className="absolute inset-[15%] rounded-full bg-[radial-gradient(circle_at_50%_34%,rgba(255,241,184,0.18),rgba(212,175,55,0.08)_38%,rgba(10,19,37,0)_74%)] blur-[18px]" />
      <div className="absolute inset-[7%] rounded-full bg-[linear-gradient(145deg,rgba(255,255,255,0.05),transparent_36%,rgba(212,175,55,0.08))]" />

      <div className="relative z-10 h-[72%] w-[72%] overflow-hidden rounded-full border border-primary/28 p-[9%] shadow-[0_30px_70px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.34),inset_0_-20px_36px_rgba(0,0,0,0.08)] sm:h-[74%] sm:w-[74%] lg:h-[76%] lg:w-[76%]">
        {Object.entries(logoSurfaceThemes).map(([themeName, theme]) => (
          <motion.div
            key={themeName}
            aria-hidden="true"
            animate={{ opacity: activeLogo.theme === themeName ? 1 : 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 rounded-full ${theme.baseClassName}`}
          >
            <div className={`absolute inset-0 rounded-full ${theme.topGlowClassName}`} />
            <div className={`absolute inset-0 rounded-full ${theme.bottomGlowClassName}`} />
            <div className={`absolute inset-0 rounded-full ${theme.shadowClassName}`} />
          </motion.div>
        ))}
        <div className={`absolute inset-[3.75%] rounded-full border ${activeSurface.ringClassName}`} />
        <div className="absolute inset-x-[16%] top-0 h-px bg-gradient-to-r from-transparent via-primary-light/75 to-transparent" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeLogo.alt}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            <img
              src={activeLogo.src}
              alt={activeLogo.alt}
              className={`h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.12)] ${activeLogo.className}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const FeaturesSection = () => {
  return (
    <section id="benefits" className="py-16 sm:py-20 lg:py-32 relative bg-background border-y border-white/5 overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-responsive relative z-10">
        
        {/* TOP SPLIT HERO HEADER */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center mb-12 lg:mb-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-[0.005em] text-white leading-[0.98] mb-5 lg:mb-6">
                Why <br />
                <AnimatedGradientText>CNES-CPT?</AnimatedGradientText>
              </h2>
              <p className="text-gray-400 text-base md:text-lg xl:text-xl leading-relaxed mb-7 lg:mb-8 max-w-lg">
                With CNES, you don't just get certified. You get guaranteed support, global recognition, and unmatched benefits that no other program dares to offer.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {['Global Recognition', 'Science-Based Ed.', 'Career Growth', 'Industry Trusted'].map((tag, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="text-white text-xs font-medium tracking-[0.06em]">{tag}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <RotatingLogoShowcase />
          </div>
        </div>

        {/* SWIPER CAROUSEL AREA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative -mx-4 px-4 sm:-mx-2 sm:px-2 md:mx-0 md:px-0 overflow-hidden"
        >
          <Swiper
            grabCursor={true}
            centeredSlides={false}
            slidesPerView={1.08}
            spaceBetween={16}
            slidesPerGroup={1}
            speed={800}
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            modules={[Autoplay]}
            className="w-full !overflow-visible !pb-10 lg:!pb-12"
          >
            {benefits.map((benefit, index) => (
              <SwiperSlide key={index} className="h-auto">
                <FlipCard benefit={benefit} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* BOTTOM VALUE STRIP (Marquee Style Pill Cards) */}
        <div className="mt-12 lg:mt-16 overflow-hidden relative w-full pt-7 lg:pt-8 border-t border-white/5">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10"></div>
          
          <div className="flex w-[200%] gap-4 sm:gap-8 animate-[scroll_20s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="flex gap-8 items-center min-w-full justify-around">
                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-primary fill-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">More Value</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">More Credibility</span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">Zero Compromise</span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">Global Recognition</span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">Science-Based</span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">Career Growth</span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 bg-surface border border-primary/16 px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.18)]">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-white font-semibold tracking-[0.08em] text-sm whitespace-nowrap">Industry Trusted</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
