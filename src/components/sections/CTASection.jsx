import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Globe,
  GraduationCap,
  PhoneCall,
  ShieldCheck,
  Star,
  Users
} from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const trustBadges = [
  { icon: <Globe className="h-4 w-4" />, label: 'Globally Recognized' },
  { icon: <ShieldCheck className="h-4 w-4" />, label: 'Industry Approved' },
  { icon: <Briefcase className="h-4 w-4" />, label: 'Career Support' },
  { icon: <GraduationCap className="h-4 w-4" />, label: 'Science-Based Education' }
];

const floatingProof = [
  {
    icon: <Users className="h-4 w-4" />,
    value: '1000+',
    label: 'Success Stories',
    className: 'left-3 top-5 sm:left-6 sm:top-7',
    delay: 0.1
  },
  {
    icon: <Award className="h-4 w-4" />,
    value: 'EREPS',
    label: 'Accredited',
    className: 'right-2 top-[38%] sm:right-5',
    delay: 0.35
  },
  {
    icon: <Globe className="h-4 w-4" />,
    value: '40+',
    label: 'Countries Recognized',
    className: 'bottom-5 left-5 sm:bottom-8 sm:left-9',
    delay: 0.6
  }
];

const CTASection = () => {
  return (
    <section className="relative overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,17,31,0.98)_0%,rgba(11,24,48,0.95)_48%,rgba(8,16,28,0.98)_100%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center opacity-[0.12] mix-blend-luminosity blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(212,175,55,0.16),transparent_36%),radial-gradient(circle_at_18%_16%,rgba(255,255,255,0.05),transparent_28%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
      </div>

      <div className="container-responsive relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.28 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.35rem] sm:rounded-[1.6rem] border border-primary/18 bg-[#0A1325]/82 p-4 sm:p-7 lg:p-9 shadow-[0_34px_90px_rgba(2,8,18,0.58),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl"
        >
          <div className="absolute -inset-px rounded-[1.6rem] bg-gradient-to-br from-primary/14 via-white/[0.035] to-primary-dark/10 opacity-60" />
          <div className="absolute right-[8%] top-[-18%] h-64 w-64 rounded-full bg-primary/10 blur-[90px]" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[0.55fr_0.45fr] lg:gap-12">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-primary/8 text-primary">
                  <Star className="h-4 w-4" />
                </span>
                <span className="editorial-label">
                  Your Fitness Career Starts Here
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.45rem,12vw,4.5rem)] font-semibold leading-[1.01] tracking-[0.005em] text-white sm:text-6xl lg:text-[4.5rem]"
              >
                Stop settling for{' '}
                <AnimatedGradientText>average.</AnimatedGradientText>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.16, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 sm:mt-6 max-w-xl text-base leading-7 sm:leading-8 text-gray-300/80 sm:text-lg"
              >
                The fitness industry rewards professionals who stand out. Build a career backed by global recognition, elite education, and real opportunities that help clients trust you before the first session begins.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.22, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 sm:mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {trustBadges.map((badge) => (
                  <div
                    key={badge.label}
                    className="group flex min-h-[52px] items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-500 hover:border-primary/25 hover:bg-white/[0.055]"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/8 text-primary transition-transform duration-500 group-hover:scale-[1.03]">
                      {badge.icon}
                    </span>
                    <span className="font-sans text-xs font-semibold tracking-[0.075em] text-white/90">{badge.label}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 sm:mt-8 flex flex-col gap-3 sm:flex-row"
              >
                <a
                  href="#enroll"
                  className="group relative inline-flex min-h-[56px] items-center justify-center overflow-hidden rounded-full bg-gold-gradient px-6 sm:px-8 py-4 text-center font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.075em] text-[#07111F] shadow-[0_18px_42px_rgba(212,175,55,0.22)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(212,175,55,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                >
                  <span className="absolute inset-0 -translate-x-full skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-[160%]" />
                  <span className="relative z-10 flex items-center gap-2">
                    Apply For Certification
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </a>
                <a
                  href="#enroll"
                  className="group relative inline-flex min-h-[56px] items-center justify-center overflow-hidden rounded-full border border-primary/35 bg-background/20 px-6 sm:px-8 py-4 text-center font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.075em] text-primary-light shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 hover:bg-primary/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <span className="absolute inset-y-0 left-0 w-0 bg-primary/12 transition-all duration-500 group-hover:w-full" />
                  <span className="relative z-10 flex items-center gap-2">
                    <PhoneCall className="h-4 w-4" />
                    Talk To Advisor
                  </span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.38, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-[0.06em] text-gray-500"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Flexible payment plans
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  Career guidance included
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 22 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[340px] sm:min-h-[400px] lg:min-h-[500px]"
            >
              <div className="absolute -inset-3 rounded-[1.5rem] border border-primary/12 bg-primary/[0.018] shadow-[0_28px_70px_rgba(0,0,0,0.34)]" />
              <div className="group relative h-[340px] overflow-hidden rounded-[1.1rem] sm:rounded-[1.3rem] border border-primary/16 bg-background/40 shadow-[0_26px_70px_rgba(0,0,0,0.46),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-[430px] lg:h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=86"
                  alt="Confident personal trainer coaching in a premium gym"
                  className="h-full w-full object-cover object-center opacity-90 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,18,0.08)_0%,rgba(3,7,18,0.26)_48%,rgba(3,7,18,0.86)_100%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_66%_28%,rgba(245,215,122,0.25),transparent_32%)]" />
                <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-primary-light/55 to-transparent" />

                {floatingProof.map((proof) => (
                  <motion.div
                    key={`${proof.value}-${proof.label}`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      opacity: { delay: proof.delay, duration: 0.55 },
                      y: { delay: proof.delay, duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
                    }}
                    className={`absolute ${proof.className} max-w-[190px] rounded-2xl border border-white/12 bg-background/48 px-4 py-3 shadow-[0_16px_42px_rgba(0,0,0,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/12 text-primary">
                        {proof.icon}
                      </span>
                      <div>
                        <p className="font-sans text-sm font-semibold tracking-[0.075em] text-white">{proof.value}</p>
                        <p className="mt-0.5 text-[10px] font-medium tracking-[0.08em] text-gray-400">{proof.label}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}

                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="rounded-2xl border border-primary/16 bg-[#0A1325]/78 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
                    <p className="text-[10px] font-semibold tracking-[0.12em] text-primary-light/80">Premium Career Pathway</p>
                    <p className="mt-2 text-lg font-semibold leading-tight text-white">Become the trainer people trust</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
