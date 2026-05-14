import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, Globe, Users, GraduationCap, HeadphonesIcon } from 'lucide-react';
import Button from '../ui/Button';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import erepsLogo from '../../assets/Logo/EREPS-logo-fc.png';
import speflLogo from '../../assets/Logo/Sport and Fitness.webp';
import europeActiveLogo from '../../assets/Logo/european Active.webp';
import europeActiveStandardsLogo from '../../assets/Logo/european standards europe active.webp';

const heroStats = [
  { icon: <Users className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />, value: '1000+', label: 'Success Stories' },
  { icon: <GraduationCap className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />, value: 'Science-Based', label: 'Curriculum' },
  { icon: <Globe className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />, value: 'Global Career', label: 'Opportunities' },
  { icon: <ShieldCheck className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />, value: 'Industry', label: 'Recognized' },
  { icon: <HeadphonesIcon className="w-7 h-7 lg:w-8 lg:h-8 text-primary" />, value: 'Expert Support', label: 'Every Step', wide: true }
];

const heroTrustLogos = [
  {
    logo: europeActiveStandardsLogo,
    alt: 'EuropeActive Standards logo',
    className: 'max-h-12 sm:max-h-14 lg:max-h-16'
  },
  {
    logo: speflLogo,
    alt: 'SPEFL-SC logo',
    className: 'max-h-16 sm:max-h-20 lg:max-h-24'
  },
  {
    logo: europeActiveLogo,
    alt: 'EuropeActive logo',
    className: 'max-h-12 sm:max-h-14 lg:max-h-16'
  }
];

const HeroSection = () => {
  return (
    <section id="top" className="relative bg-background overflow-hidden flex flex-col justify-between pt-20 pb-8 sm:pt-28 sm:pb-10 lg:min-h-screen lg:pb-0">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/88 to-background/76 z-10 lg:bg-gradient-to-r lg:from-background lg:via-background/90 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Elite Fitness Trainer"
          className="w-full h-full object-cover object-[62%_center] opacity-55 sm:opacity-65 lg:object-right lg:opacity-80"
        />
        <div className="absolute right-[8%] top-[8%] z-20 h-72 w-72 rounded-full bg-primary/8 blur-[105px]" />
        <div className="absolute bottom-[14%] right-[18%] z-20 h-48 w-72 rounded-full bg-[#1C3763]/18 blur-[92px]" />
      </div>

      <div className="container-responsive relative z-30 flex flex-grow flex-col justify-center">
        <div className="grid gap-6 sm:gap-9 lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mx-auto mt-3 w-full max-w-[22rem] text-center sm:max-w-2xl lg:mx-0 lg:mt-12 lg:text-left"
          >
            <p className="editorial-label mb-3 lg:mb-2">
              The Most Trusted
            </p>
            <h1 className="font-display mx-auto max-w-[21rem] text-[clamp(2.25rem,10.2vw,2.95rem)] sm:max-w-none sm:text-[clamp(3.6rem,11vw,5.25rem)] md:text-7xl xl:text-8xl font-semibold leading-[1.02] sm:leading-[0.96] mb-3 sm:mb-4 text-white lg:mx-0 [overflow-wrap:normal]">
              <AnimatedGradientText className="block">GOLD</AnimatedGradientText>
              <span className="text-white block">STANDARD CERTIFICATION</span>
            </h1>
            <p className="text-primary-light text-sm sm:text-xl lg:text-2xl font-medium tracking-[0.08em] sm:tracking-[0.1em] mb-5 lg:mb-8">
              For Personal Trainers
            </p>

            <div className="mb-5 sm:mb-6 lg:mb-8">
              <h2 className="text-white font-semibold text-xs sm:text-base lg:text-lg tracking-[0.05em] mb-2 sm:mb-3">
                CNES - CERTIFIED PERSONAL TRAINER
              </h2>
              <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-6 sm:leading-relaxed max-w-lg mx-auto lg:mx-0">
                Turn your passion for health and fitness into a career, helping others enjoy a better life through leading them to achieve their health and fitness goals.
              </p>
            </div>

            <Button size="lg" withGlow className="mb-0 sm:mb-6 lg:mb-10 w-full sm:w-auto min-h-[52px] text-[12px] sm:text-base lg:text-lg py-3.5 sm:py-4 px-3.5 sm:px-8 rounded-md font-semibold tracking-[0.04em]">
              <span className="sm:hidden">Start Your Career</span>
              <span className="hidden sm:inline">Start Your Fitness Career Today</span>
              <Rocket className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <p className="hidden sm:block text-gray-400 text-sm leading-relaxed max-w-lg mx-auto lg:mx-0">
              Millions of fitness professionals started where you are. Today, they are industry leaders. Now, it's your turn. Launch your career with CNES-CPT, one of the most trusted and science-based personal training certifications designed to turn beginners into confident professionals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="relative flex w-full max-w-[22rem] flex-col items-center justify-center gap-4 sm:max-w-md sm:gap-6 lg:max-w-none lg:items-end lg:gap-0 lg:h-full"
          >
            <div className="order-2 lg:order-1 w-32 h-32 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full bg-white p-2 shadow-[0_22px_54px_rgba(2,8,18,0.32)] ring-1 ring-[#D4AF37]/30 lg:mb-12 transform hover:scale-[1.015] transition-transform duration-700">
              <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center border border-[#D4AF37]/35 p-5 text-center shadow-[inset_0_0_0_8px_rgba(212,175,55,0.035)]">
                <img
                  src={erepsLogo}
                  alt="EREPS logo"
                  className="h-12 w-28 object-contain sm:h-20 sm:w-44 lg:h-24 lg:w-48"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 grid w-full max-w-md grid-cols-2 gap-3 sm:max-w-xl sm:grid-cols-3 sm:gap-4 lg:max-w-2xl">
              {heroTrustLogos.map((item, index) => (
                <div
                  key={item.alt}
                  className={`group flex min-h-[96px] items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-white/95 px-4 py-5 shadow-2xl shadow-black/20 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#D4AF37]/35 hover:shadow-[0_26px_54px_rgba(2,8,18,0.28)] sm:min-h-[118px] sm:px-5 sm:py-6 lg:min-h-[132px] ${index === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <img
                    src={item.logo}
                    alt={item.alt}
                    className={`h-full w-full object-contain ${item.className}`}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hidden sm:block border-t border-white/10 bg-surface/90 backdrop-blur-md relative z-30 mt-10 lg:mt-12 py-4 lg:py-6">
        <div className="container-responsive">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3 lg:gap-0 lg:divide-x lg:divide-white/10">
            {heroStats.map((stat) => (
              <div
                key={`${stat.value}-${stat.label}`}
                className={`flex items-center gap-2.5 sm:gap-4 px-3 sm:px-4 py-3 rounded-xl bg-white/[0.03] lg:bg-transparent lg:rounded-none ${stat.wide ? 'col-span-2 lg:col-span-1' : ''}`}
              >
                {stat.icon}
                <div className="min-w-0">
                  <p className="text-white font-semibold text-xs sm:text-sm lg:text-lg leading-tight truncate">{stat.value}</p>
                  <p className="text-gray-400 text-[10px] sm:text-xs tracking-[0.08em]">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
