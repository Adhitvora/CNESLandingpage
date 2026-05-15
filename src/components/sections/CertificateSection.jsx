import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, BriefcaseBusiness, ChevronLeft, ChevronRight, Globe, ShieldCheck, Star, Award, MapPin, X } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import cnesCertificate from '../../assets/certificates/WhatsApp Image 2026-05-11 at 09.17.12.jpeg';
import europeActiveCertificate from '../../assets/certificates/WhatsApp Image 2026-05-11 at 09.17.11.jpeg';
import erepsCertificate from '../../assets/certificates/ereps-certificate.svg';
import speflCertificate from '../../assets/certificates/spefl-certificate.svg';
import fwpiCertificate from '../../assets/certificates/fwpi-certificate.svg';
import erepsLogo from '../../assets/Logo/EREPS-logo-fc.png';
import speflLogo from '../../assets/Logo/Sport and Fitness.png';
import aceLogo from '../../assets/Logo/ACE-Logo.png';
import fwpiLogo from '../../assets/Logo/FWPI-logo.png';
import cprAedImage from '../../assets/Logo/CPRAED.jpg';

const certificateSlides = [
  {
    id: 'cnes-cpt',
    name: 'CNES-CPT Official Certificate',
    shortName: 'CNES-CPT',
    image: cnesCertificate,
    description: 'Your official personal trainer credential with EREPS and EuropeActive recognition displayed on the certificate.'
  },
  {
    id: 'ereps-membership',
    name: 'EREPS Membership Credential',
    shortName: 'EREPS',
    image: erepsCertificate,
    description: 'Professional membership recognition for trainers pursuing international mobility and registry credibility.'
  },
  {
    id: 'ace-approved',
    name: 'ACE Approved Certificate',
    shortName: 'ACE',
    image: aceLogo,
    description: 'ACE-approved education signal supporting a stronger international continuing education profile.'
  },
  {
    id: 'fwpi-membership',
    name: 'FWPI Membership Credential',
    shortName: 'FWPI',
    image: fwpiCertificate,
    description: 'Professional membership credential designed to support your trainer identity and career presence.'
  },
  {
    id: 'cpr-aed',
    name: 'CPR/AED Certification',
    shortName: 'CPR/AED',
    image: cprAedImage,
    description: 'Emergency-readiness credential included to strengthen client safety and professional trust.'
  },
  {
    id: 'spefl-government',
    name: 'SPEFL-SC Government Recognition',
    shortName: 'SPEFL-SC',
    image: speflCertificate,
    description: 'Government-recognized sector skill credibility for structured sports and fitness education.'
  }
].filter((slide) => slide.image);

const accreditationSlides = [
  {
    id: 'ereps-accredited',
    name: 'EREPS Accredited',
    shortName: 'EREPS',
    image: erepsLogo,
    description: 'European Register of Exercise Professionals affiliation supporting global trainer recognition.'
  },
  {
    id: 'europeactive-recognition',
    name: 'EuropeActive Recognition',
    shortName: 'EuropeActive',
    image: europeActiveCertificate,
    description: 'International standards alignment powering CNES education quality and professional credibility.'
  },
  {
    id: 'spefl-affiliation',
    name: 'SPEFL-SC Affiliation',
    shortName: 'SPEFL-SC',
    image: speflLogo,
    description: 'Sector skill council affiliation adding recognized credibility in the Indian fitness industry.'
  },
  {
    id: 'ace-curriculum',
    name: 'ACE Approved Curriculum',
    shortName: 'ACE',
    image: aceLogo,
    description: 'ACE-approved curriculum value included to strengthen international education positioning.'
  },
  {
    id: 'fwpi-recognition',
    name: 'FWPI Recognition',
    shortName: 'FWPI',
    image: fwpiLogo,
    description: 'Fitness and wellness professional recognition supporting your broader professional identity.'
  }
].filter((slide) => slide.image);

const trustFeatures = [
  { 
    icon: <Globe className="w-5 h-5 text-primary" />, 
    title: 'International Recognition',
    text: 'Valid in 40+ countries'
  },
  { 
    icon: <BriefcaseBusiness className="w-5 h-5 text-primary" />, 
    title: 'Global Career Access',
    text: 'International opportunities'
  },
  { 
    icon: <ShieldCheck className="w-5 h-5 text-primary" />, 
    title: 'Industry Approved',
    text: 'Trusted standards'
  },
  { 
    icon: <BadgeCheck className="w-5 h-5 text-primary" />, 
    title: 'Professional Credibility',
    text: 'Elite certification value'
  }
];

const stats = [
  {
    icon: <MapPin className="w-4 h-4" />,
    value: '40+',
    label: 'Countries'
  },
  {
    icon: <Award className="w-4 h-4" />,
    value: 'EuropeActive',
    label: 'Approved'
  },
  {
    icon: <Star className="w-4 h-4" />,
    value: 'Global',
    label: 'Opportunities'
  },
  {
    icon: <ShieldCheck className="w-4 h-4" />,
    value: 'Trusted',
    label: 'Standards'
  }
];

const carouselTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1]
};

const CertificateSlider = ({
  title,
  subtitle,
  slides,
  intervalMs,
  initialDelayMs = 0,
  onPreview
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeCert = slides[activeIndex];
  const previousCert = slides[(activeIndex - 1 + slides.length) % slides.length];
  const nextCert = slides[(activeIndex + 1) % slides.length];
  const hasMultipleSlides = slides.length > 1;

  const goToCertificate = useCallback((index) => {
    setActiveIndex((index + slides.length) % slides.length);
  }, [slides.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % slides.length);
  }, [slides.length]);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || !hasMultipleSlides) return undefined;

    let intervalId;
    const startTimerId = window.setTimeout(() => {
      showNext();
      intervalId = window.setInterval(showNext, intervalMs);
    }, initialDelayMs);

    return () => {
      window.clearTimeout(startTimerId);
      if (intervalId) {
        window.clearInterval(intervalId);
      }
    };
  }, [hasMultipleSlides, initialDelayMs, intervalMs, isPaused, showNext]);

  const handleDragEnd = (_, info) => {
    if (!hasMultipleSlides) return;

    const swipePower = Math.abs(info.offset.x) * info.velocity.x;

    if (swipePower < -9000 || info.offset.x < -70) {
      showNext();
      return;
    }

    if (swipePower > 9000 || info.offset.x > 70) {
      showPrevious();
    }
  };

  if (!activeCert) return null;

  return (
    <div className="relative mx-auto w-full">
      <div className="absolute -inset-2 rounded-[1.55rem] border border-primary/12 bg-primary/[0.018] shadow-[0_26px_70px_rgba(0,0,0,0.36)]" />
      <div className="absolute -inset-px rounded-[1.35rem] bg-gradient-to-br from-primary/25 via-white/[0.035] to-primary-dark/12 opacity-85 blur-[1px]" />
      <div
        className="group relative overflow-hidden rounded-[1.2rem] border border-primary/22 bg-[#0A1325]/86 p-3 shadow-[0_26px_68px_rgba(2,8,18,0.58),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08)_0%,transparent_34%,rgba(212,175,55,0.10)_100%)]" />
        <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/60 to-transparent" />

        <div className="relative z-10 mb-3 border-b border-white/10 pb-3">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-light/80">
            {activeCert.shortName}
          </p>
          <h3 className="font-display text-lg font-semibold leading-tight tracking-[0.005em] text-white sm:text-xl">
            {title}
          </h3>
          <p className="mt-1 max-w-xl text-xs leading-5 text-gray-400 sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div className="relative aspect-[1.24/1] overflow-hidden rounded-[1rem] bg-[linear-gradient(135deg,rgba(11,24,48,0.96),rgba(7,17,31,0.92))] shadow-[inset_0_20px_60px_rgba(2,8,18,0.48)] sm:aspect-[1.62/1] lg:aspect-[1.82/1]">
          <div className="absolute inset-3 rounded-xl sm:inset-4" />
          {hasMultipleSlides && (
            <div className="absolute inset-x-[10%] top-[7%] hidden h-[76%] items-center justify-between md:flex">
              {[previousCert, nextCert].map((cert, index) => (
                <motion.img
                  key={`${cert.id}-ghost-${activeCert.id}-${index}`}
                  src={cert.image}
                  alt=""
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.86, x: index === 0 ? -18 : 18 }}
                  animate={{ opacity: 0.18, scale: 0.9, x: 0 }}
                  transition={carouselTransition}
                  className={`h-[76%] w-[38%] select-none rounded-md border border-white/10 object-contain opacity-20 blur-[0.4px] ${
                    index === 0 ? '-rotate-3' : 'rotate-3'
                  }`}
                />
              ))}
            </div>
          )}
          <motion.div
            key={`glow-${activeCert.id}`}
            initial={{ opacity: 0.25, scale: 0.94 }}
            animate={{ opacity: 0.68, scale: 1 }}
            transition={carouselTransition}
            className="absolute inset-x-[8%] bottom-[5%] h-[30%] rounded-full bg-primary/14 blur-3xl"
          />

          <AnimatePresence mode="wait">
            <motion.button
              type="button"
              key={activeCert.id}
              drag={hasMultipleSlides ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={handleDragEnd}
              onClick={() => onPreview?.(activeCert)}
              aria-label={`Preview ${activeCert.name}`}
              initial={{ opacity: 0, scale: 0.955, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.982, y: -8 }}
              transition={carouselTransition}
              className="absolute inset-0 z-10 flex cursor-zoom-in items-center justify-center px-2 py-3 active:cursor-grabbing sm:px-5 sm:py-5 lg:px-6 lg:py-6"
            >
              <img
                src={activeCert.image}
                alt={activeCert.name}
                draggable="false"
                className="h-full max-h-[210px] w-full select-none rounded-md object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.58)] sm:max-h-[220px] lg:max-h-[230px]"
              />
            </motion.button>
          </AnimatePresence>

          {hasMultipleSlides && (
            <>
              <button
                type="button"
                onClick={showPrevious}
                aria-label={`Show previous slide in ${title}`}
                className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-background/45 text-white/85 shadow-[0_10px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:left-4 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={`Show next slide in ${title}`}
                className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-background/45 text-white/85 shadow-[0_10px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:right-4 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="relative z-10 mt-3 flex flex-col gap-3 border-t border-white/10 pt-3 md:flex-row md:items-center md:justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCert.id}-caption`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <p className="mb-1 text-[10px] font-semibold tracking-[0.14em] text-primary-light/80">
                {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </p>
              <h4 className="font-display text-base font-semibold tracking-[0.005em] text-white sm:text-lg">{activeCert.name}</h4>
              <p className="mt-1 max-w-lg text-xs leading-5 text-gray-400 sm:text-sm">{activeCert.description}</p>
            </motion.div>
          </AnimatePresence>

          {hasMultipleSlides && (
            <div className="flex shrink-0 items-center gap-2" aria-label={`${title} pagination`}>
              {slides.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => goToCertificate(index)}
                  aria-label={`Show ${cert.name}`}
                  aria-current={activeIndex === index ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 ${
                    activeIndex === index
                      ? 'w-9 bg-primary shadow-[0_10px_20px_rgba(212,175,55,0.18)]'
                      : 'w-2.5 bg-white/25 hover:bg-primary/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const CertificateLightbox = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#030812]/80 px-4 py-6 backdrop-blur-xl sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${certificate.name}`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-background/55 text-white/90 shadow-[0_14px_34px_rgba(0,0,0,0.32)] backdrop-blur-md transition-all duration-300 hover:border-primary/35 hover:bg-primary/10 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <motion.div
            className="relative w-full max-w-6xl overflow-hidden rounded-[1.35rem] border border-primary/20 bg-[#0A1325]/92 p-3 shadow-[0_36px_110px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-5"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08)_0%,transparent_34%,rgba(212,175,55,0.10)_100%)]" />
            <div className="relative flex max-h-[78vh] items-center justify-center rounded-[1rem] bg-[linear-gradient(135deg,rgba(11,24,48,0.96),rgba(7,17,31,0.92))] p-3 sm:p-5">
              <img
                src={certificate.image}
                alt={certificate.name}
                className="max-h-[70vh] w-full select-none rounded-md object-contain drop-shadow-[0_30px_48px_rgba(0,0,0,0.62)]"
              />
            </div>
            <div className="relative mt-4 border-t border-white/10 pt-4">
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-light/80">
                {certificate.shortName}
              </p>
              <h3 className="font-display text-xl font-semibold tracking-[0.005em] text-white sm:text-2xl">
                {certificate.name}
              </h3>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-400">
                {certificate.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const CertificateSection = () => {
  const [previewCertificate, setPreviewCertificate] = useState(null);

  const closePreview = useCallback(() => {
    setPreviewCertificate(null);
  }, []);

  return (
    <section id="certifications" className="relative overflow-hidden bg-background py-14 sm:py-20 lg:py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,17,31,0.98)_0%,rgba(10,19,37,0.94)_48%,rgba(8,16,28,0.98)_100%)]" />
        <div className="absolute inset-0 opacity-[0.11] bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=80')] bg-cover bg-center blur-[1px] grayscale" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,17,31,0.98)_0%,rgba(8,16,28,0.76)_48%,rgba(7,17,31,0.9)_100%)]" />
        <div className="absolute left-[56%] top-[12%] h-[38%] w-[38%] rounded-full bg-primary/9 blur-[130px]" />
        <div className="absolute -bottom-[18%] right-[8%] h-[34%] w-[40%] rounded-full bg-primary-dark/12 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/18 to-transparent" />
      </div>

      <div className="container-responsive relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-[0.48fr_0.52fr] lg:gap-12 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-primary to-transparent" />
              <span className="editorial-label">Global Recognition</span>
            </div>
            
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-semibold tracking-[0.005em] text-white leading-[1.03] mb-5">
              <AnimatedGradientText>Global Recognition</AnimatedGradientText><br />
              That Elevates<br className="hidden sm:block" /> Your Career.
            </h2>
            
            <p className="max-w-lg text-base md:text-[17px] text-gray-300/80 leading-7 md:leading-8">
              CNES credentials are presented as official career assets, built to signal international readiness, disciplined education, and premium professional credibility at first glance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
            {trustFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="group editorial-card relative min-h-[104px] rounded-xl p-4 backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white/[0.05]"
              >
                <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-70" />
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/8 text-primary transition-transform duration-500 group-hover:scale-[1.03]">
                    {feature.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="mb-1.5 text-sm font-semibold text-white">{feature.title}</h4>
                    <p className="text-xs leading-5 text-gray-400 sm:text-sm">{feature.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-6 md:grid-cols-2 md:gap-5 lg:mt-12 lg:gap-7"
        >
          <CertificateSlider
            title="Certificates You'll Receive"
            subtitle="Professional credentials and memberships included with your CNES-CPT journey."
            slides={certificateSlides}
            intervalMs={4000}
            onPreview={setPreviewCertificate}
          />

          <CertificateSlider
            title="CNES Recognition & Accreditations"
            subtitle="Accredited by trusted global organizations that define excellence in fitness education."
            slides={accreditationSlides}
            intervalMs={5000}
            initialDelayMs={1800}
            onPreview={setPreviewCertificate}
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 border-t border-white/10 pt-6 lg:mt-14"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={`${stat.value}-${stat.label}`}
                className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.035] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <div className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">{stat.value}</span>
                  <span className="block text-[10px] font-medium tracking-[0.1em] text-gray-500">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      <CertificateLightbox certificate={previewCertificate} onClose={closePreview} />
    </section>
  );
};

export default CertificateSection;
