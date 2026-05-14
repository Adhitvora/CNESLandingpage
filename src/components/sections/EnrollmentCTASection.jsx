import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock3, Globe, PhoneCall, ShieldCheck, Users } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';



const getTimeRemaining = (targetDate) => {
  const total = Math.max(0, targetDate.getTime() - Date.now());

  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60)
  };
};

const CountdownUnit = ({ value, label }) => {
  const displayValue = String(value).padStart(2, '0');

  return (
    <div className="relative flex h-[68px] min-w-[70px] flex-col items-center justify-center overflow-hidden rounded-[1rem] border border-primary/24 bg-[#07111F]/78 px-2.5 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_14px_32px_rgba(2,8,18,0.22)] backdrop-blur-xl sm:h-[74px] sm:min-w-[76px]">
      <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/70 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.06),transparent_46%,rgba(212,175,55,0.08))]" />
      <span
        key={displayValue}
        className="countdown-flip relative z-10 font-display text-[1.45rem] font-semibold leading-none tracking-[0.02em] text-white sm:text-[1.7rem]"
      >
        {displayValue}
      </span>
      <span className="relative z-10 mt-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-primary-light/82 sm:text-[9px]">
        {label}
      </span>
    </div>
  );
};

const EnrollmentCTASection = ({
  eyebrow = 'Limited Enrollment',
  title = 'Next Batch Closing Soon',
  description = 'Secure your seat before enrollment closes.'
}) => {
  const targetDate = useMemo(
    () => new Date(Date.now() + (9 * 24 * 60 * 60 * 1000) + (7 * 60 * 60 * 1000) + (41 * 60 * 1000)),
    []
  );
  const [timeRemaining, setTimeRemaining] = useState(() => getTimeRemaining(targetDate));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeRemaining(getTimeRemaining(targetDate));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetDate]);

  return (
    <section className="relative overflow-hidden bg-background py-6 sm:py-7 lg:py-8">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,17,31,0.98)_0%,rgba(10,19,37,0.96)_52%,rgba(8,16,28,0.98)_100%)]" />
        <div className="absolute left-[8%] top-[-45%] h-44 w-72 rounded-full bg-primary/8 blur-[92px]" />
        <div className="absolute right-[10%] bottom-[-45%] h-48 w-72 rounded-full bg-[#17345D]/18 blur-[96px]" />
      </div>

      <div className="container-responsive relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.34 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-[1.4rem] border border-primary/18 bg-[#0A1325]/88 px-4 py-4 shadow-[0_24px_72px_rgba(2,8,18,0.42),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:px-5 sm:py-5 lg:px-6 lg:py-5"
        >
          <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.065),transparent_36%,rgba(212,175,55,0.08))]" />
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/68 to-transparent" />
          <div className="absolute right-[8%] top-[-50%] h-44 w-44 rounded-full bg-primary/10 blur-[78px] transition-opacity duration-500 group-hover:opacity-90" />

          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-3 xl:gap-6">
            <div className="min-w-0">
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                  <Clock3 className="h-3.5 w-3.5" />
                </span>
                <span className="editorial-label text-[10px] sm:text-[11px]">{eyebrow}</span>
              </div>
              <h2 className="max-w-[16ch] text-[clamp(1.85rem,6vw,2.85rem)] font-semibold leading-[1.02] tracking-[0.005em] text-white [text-wrap:balance]">
                <AnimatedGradientText className="inline-block">{title}</AnimatedGradientText>
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-300/78 sm:text-[15px]">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 lg:justify-center">
              
              <CountdownUnit value={timeRemaining.hours} label="Hours" />
              <CountdownUnit value={timeRemaining.minutes} label="Minutes" />
              <CountdownUnit value={timeRemaining.seconds} label="Seconds" />
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href="#enroll"
                className="group/cta relative inline-flex min-h-[50px] items-center justify-center overflow-hidden rounded-full bg-gold-gradient px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.075em] text-background shadow-[0_18px_42px_rgba(212,175,55,0.24)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(212,175,55,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 sm:flex-1 lg:flex-none xl:flex-1"
              >
                <span className="absolute inset-0 -translate-x-full skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover/cta:translate-x-[160%]" />
                <span className="relative z-10 flex items-center gap-2">
                  Reserve Your Spot
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                </span>
              </a>

             
            </div>

         
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EnrollmentCTASection;
