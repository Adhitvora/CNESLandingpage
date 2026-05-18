import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Infinity,
  Layers3,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import cnesLogo from '../../assets/Logo.png';
import CPRAEDLogo from '../../assets/Logo/CPRAED.jpg';
import erepsLogo from '../../assets/Logo/EREPS-logo-fc.png';
import speflLogo from '../../assets/Logo/Sport and Fitness.webp';
import europeActiveLogo from '../../assets/Logo/european Active.webp';
import europeActiveStandardsLogo from '../../assets/Logo/european standards europe active.webp';
import aceLogo from '../../assets/Logo/ACE-Logo.png';
import fwpiLogo from '../../assets/Logo/FWPI-logo.png';
import EnrollmentCTASection from './EnrollmentCTASectioncol';
import { fa } from 'zod/v4/locales';

const offerItems = [
  {
    title: 'CNES CPT',
    label: 'Complete curriculum',
    description: 'Structured personal trainer education with research-based learning, guided modules, and assessment prep.',
    icon: <GraduationCap className="h-5 w-5" />,
    logo: cnesLogo,
    logoClassName: 'max-h-7 max-w-[92px]'
  },
  {
    title: 'EREPS Membership',
    label: 'International registry',
    description: 'Professional recognition designed to support global fitness career mobility.',
    icon: <Award className="h-5 w-5" />,
    logo: erepsLogo,
    logoClassName: 'max-h-9 max-w-[116px]',
    lightPlate: true
  },
  {
    title: 'Government Certification',
    label: 'SPEFL-SC aligned',
    description: 'Earn an Additional Government-recognized Certification Level 4 General Fitness Trainer by SPEFL-SC, adding strong credibility in the Indian fitness industry.',
    icon: <ShieldCheck className="h-5 w-5" />,
    logo: speflLogo,
    logoClassName: 'max-h-10 max-w-[126px]',
    lightPlate: true
  },
  {
    title: 'ACE Approved Course',
    label: 'Global education value',
    description: 'Boost your Global Profile with an internationally Recognized CNES Ace-Approved PT Essentials Certification included at no extra cost.',
    icon: <Sparkles className="h-5 w-5" />,
    logo: aceLogo,
    logoClassName: 'max-h-7 max-w-[86px]',
    lightPlate: true
  },
  {
    title: 'FWPI Membership',
    label: 'Professional identity',
    description: 'FWPI Membership supports your professional presence with membership credibility and trainer identity value.',
    icon: <Infinity className="h-5 w-5" />,
    logo: fwpiLogo,
    logoClassName: 'max-h-7 max-w-[92px]',
    lightPlate:false
  },
  {
    title: 'CPR AED',
    label: 'Safety credential',
    description: 'A client-safety signal that strengthens your trainer profile from day one.',
    icon: <HeartPulse className="h-5 w-5" />,
    logo: CPRAEDLogo,
    logoClassName: 'max-h-12 max-w-[116px]',
    lightPlate: true
  },
  /*{
    title: 'Free Recertification',
    label: 'Long-term value',
    description: 'Your CNES-CPT certification remains valid for 2 years, with your first recertification absolutely free.',
    icon: <Infinity className="h-5 w-5" />,
    logo: cnesLogo,
    logoClassName: 'max-h-7 max-w-[92px]'
  },*/
  {
    title: 'Digital Textbook',
    label: 'Study-ready resource',
    description: 'A complete PDF textbook for focused learning and future reference.',
    icon: <BookOpen className="h-5 w-5" />
  },
  {
    title: 'Job Assistance',
    label: 'Career pathway',
    description: 'Interview support and placement guidance for eligible candidates.',
    icon: <Briefcase className="h-5 w-5" />
  }
];

const logoStrip = [
  { src: europeActiveStandardsLogo, alt: 'EuropeActive Standards', className: 'max-h-10 sm:max-h-12' },
  { src: erepsLogo, alt: 'EREPS', className: 'max-h-10 sm:max-h-12' },
  { src: europeActiveLogo, alt: 'EuropeActive', className: 'max-h-9 sm:max-h-11' },
  { src: speflLogo, alt: 'SPEFL-SC', className: 'max-h-12 sm:max-h-14' }
];

const OfferCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.28 }}
    transition={{ delay: index * 0.05, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
    className="group relative min-h-[230px] overflow-hidden rounded-xl border border-white/10 bg-[#0A1325]/86 p-5 shadow-[0_18px_48px_rgba(2,8,18,0.34)] transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:bg-[#0C172B]"
  >
    <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.065),transparent_42%,rgba(212,175,55,0.065))]" />
    <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-primary/42 to-transparent" />
    <div className="relative z-10 flex h-full flex-col justify-between gap-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/24 bg-primary/10 text-primary shadow-[0_12px_28px_rgba(212,175,55,0.08)]">
          {item.icon}
        </div>
        <span className="rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-light/80">
          Included
        </span>
      </div>

      <div>
        {item.logo && (
          <div className={`mb-4 inline-flex h-12 min-w-[120px] items-center justify-center rounded-xl border px-3 ${item.lightPlate ? 'border-primary/18 bg-white shadow-sm' : 'border-white/10 bg-white/[0.04]'}`}>
            <img src={item.logo} alt={`${item.title} logo`} className={`w-full object-contain ${item.logoClassName}`} />
          </div>
        )}
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-light/72">{item.label}</p>
        <h3 className="font-display text-2xl font-semibold leading-tight tracking-[0.005em] text-white">{item.title}</h3>
        <p className="mt-3 text-sm leading-6 text-gray-400">{item.description}</p>
      </div>
    </div>
  </motion.div>
);

const OfferStackSection = () => {
  return (
    <section id="offer" className="relative overflow-hidden bg-background py-16 sm:py-20 lg:py-28">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,17,31,0.98)_0%,rgba(8,16,28,0.95)_52%,rgba(10,19,37,0.98)_100%)]" />
        <div className="absolute left-[6%] top-[8%] h-80 w-80 rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute right-[6%] bottom-[2%] h-80 w-[28rem] rounded-full bg-[#1C3763]/16 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/22 to-transparent" />
      </div>

      <div className="container-responsive relative z-10">
        <div className="mb-10 grid items-end gap-7 lg:mb-14 lg:grid-cols-[0.58fr_0.42fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-primary to-transparent" />
              <span className="editorial-label">Premium Offer Stack</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold leading-[1.01] tracking-[0.005em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Everything included <br />
              with <AnimatedGradientText>CNES-CPT</AnimatedGradientText>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base leading-7 text-gray-300/82 sm:text-lg sm:leading-8 lg:ml-auto"
          >
            A complete professional package that stacks education, global credibility, emergency readiness, career support, and renewal value into one high-trust certification pathway.
          </motion.p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[1.35rem] border border-primary/20 bg-[#091525]/90 p-5 shadow-[0_30px_82px_rgba(2,8,18,0.52),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-7 lg:col-span-5 lg:min-h-[520px]"
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.075),transparent_34%,rgba(212,175,55,0.12))]" />
            <div className="absolute right-[-18%] top-[-16%] h-72 w-72 rounded-full bg-primary/14 blur-[90px]" />
            <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/72 to-transparent" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-7 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/24 bg-primary/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-primary-light">
                  <Layers3 className="h-4 w-4 text-primary" />
                  Complete Professional Package
                </span>
                <div className="hidden h-12 w-12 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary sm:flex">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              <h3 className="font-display text-3xl font-semibold leading-[1.04] tracking-[0.005em] text-white sm:text-4xl lg:text-5xl">
                One enrollment. <br />
                A full-stack career launch.
              </h3>
              <p className="mt-5 max-w-md text-base leading-7 text-gray-300/82">
                CNES-CPT is positioned as a complete professional ecosystem, not a bare certificate. You receive the credibility layers clients, gyms, and international employers look for.
              </p>

              

              <div className="my-7 grid gap-3 sm:grid-cols-2">
                {['Global credential signals', 'Bonus certifications', 'Career support layer', 'Renewal value included'].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/88">{item}</span>
                  </div>
                ))}
              </div>
                  <EnrollmentCTASection/>
              <div className="mt-auto">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-light/72">Accreditation & Affiliations</p>
                <div className="grid grid-cols-2 gap-3">
                  {logoStrip.map((logo) => (
                    <div key={logo.alt} className="flex min-h-[78px] items-center justify-center rounded-xl border border-primary/14 bg-white px-4 py-3 shadow-[0_14px_34px_rgba(2,8,18,0.22)]">
                      <img src={logo.src} alt={`${logo.alt} logo`} className={`w-full object-contain ${logo.className}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
            {offerItems.map((item, index) => (
              <OfferCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferStackSection;
