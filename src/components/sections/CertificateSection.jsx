import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Globe, Briefcase, ShieldCheck, UserCheck, Star, Award, MapPin } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import europeActiveCertificate from '../../assets/certificates/WhatsApp Image 2026-05-11 at 09.17.11.jpeg';
import cnesCertificate from '../../assets/certificates/WhatsApp Image 2026-05-11 at 09.17.12.jpeg';

const certificates = [
  {
    id: 'europeactive-accreditation',
    name: 'EuropeActive Accreditation',
    shortName: 'EuropeActive',
    image: europeActiveCertificate,
    description: 'Official accreditation confirming CNES delivery against approved EuropeActive personal trainer standards.'
  },
  {
    id: 'cnes-cpt',
    name: 'CNES-CPT Official Certificate',
    shortName: 'CNES',
    image: cnesCertificate,
    description: 'A real CNES certified personal trainer credential with EREPS and EuropeActive recognition displayed on the certificate.'
  }
];

const trustFeatures = [
  { 
    icon: <Globe className="w-5 h-5 text-primary" />, 
    title: 'International Recognition',
    text: 'Valid in 40+ countries worldwide.'
  },
  { 
    icon: <Briefcase className="w-5 h-5 text-primary" />, 
    title: 'Global Career Access',
    text: 'Direct entry to international gyms.'
  },
  { 
    icon: <ShieldCheck className="w-5 h-5 text-primary" />, 
    title: 'Industry Approved Standards',
    text: 'Aligns with global exercise registries.'
  },
  { 
    icon: <UserCheck className="w-5 h-5 text-primary" />, 
    title: 'Professional Credibility',
    text: 'A mark of elite professional status.'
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

const CertificateSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeCert = certificates[activeIndex];
  const previousCert = certificates[(activeIndex - 1 + certificates.length) % certificates.length];
  const nextCert = certificates[(activeIndex + 1) % certificates.length];

  const goToCertificate = useCallback((index) => {
    setActiveIndex((index + certificates.length) % certificates.length);
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % certificates.length);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current - 1 + certificates.length) % certificates.length);
  }, []);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(showNext, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, showNext]);

  const handleDragEnd = (_, info) => {
    const swipePower = Math.abs(info.offset.x) * info.velocity.x;

    if (swipePower < -9000 || info.offset.x < -70) {
      showNext();
      return;
    }

    if (swipePower > 9000 || info.offset.x > 70) {
      showPrevious();
    }
  };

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
        <div className="grid items-center gap-9 lg:grid-cols-[0.45fr_0.55fr] lg:gap-12 xl:gap-16">
          <div className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8 max-w-xl"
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {trustFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="group editorial-card relative h-full min-h-[112px] lg:min-h-[120px] rounded-xl p-4 lg:p-5 backdrop-blur-md transition-all duration-500 hover:-translate-y-0.5 hover:border-primary/25 hover:bg-white/[0.05]"
                >
                  <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent opacity-70" />
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/8 text-primary transition-transform duration-500 group-hover:scale-[1.03]">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-white">{feature.title}</h4>
                      <p className="text-sm leading-6 text-gray-400">{feature.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[820px]"
            >
              <div className="absolute -inset-3 rounded-[1.9rem] border border-primary/12 bg-primary/[0.018] shadow-[0_36px_92px_rgba(0,0,0,0.42)]" />
              <div className="absolute -inset-px rounded-[1.55rem] bg-gradient-to-br from-primary/25 via-white/[0.035] to-primary-dark/12 opacity-85 blur-[1px]" />
              <div
                className="group relative overflow-hidden rounded-[1.35rem] border border-primary/22 bg-[#0A1325]/86 p-3 shadow-[0_34px_88px_rgba(2,8,18,0.66),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-4"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onTouchEnd={() => setIsPaused(false)}
              >
                <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08)_0%,transparent_34%,rgba(212,175,55,0.10)_100%)]" />
                <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:24px_24px]" />
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/60 to-transparent" />
                <div className="relative aspect-[1.22/1] sm:aspect-[1.5/1] lg:aspect-[1.6/1] overflow-hidden rounded-[1rem]  bg-[linear-gradient(135deg,rgba(11,24,48,0.96),rgba(7,17,31,0.92))] shadow-[inset_0_20px_60px_rgba(2,8,18,0.48)]">
                  <div className="absolute inset-3 rounded-xl  sm:inset-4" />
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
                  <motion.div
                    key={`glow-${activeCert.id}`}
                    initial={{ opacity: 0.25, scale: 0.94 }}
                    animate={{ opacity: 0.68, scale: 1 }}
                    transition={carouselTransition}
                    className="absolute inset-x-[8%] bottom-[5%] h-[30%] rounded-full bg-primary/14 blur-3xl"
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCert.id}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.12}
                      onDragEnd={handleDragEnd}
                      initial={{ opacity: 0, scale: 0.955, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.982, y: -8 }}
                      transition={carouselTransition}
                      className="absolute inset-0 z-10 flex cursor-grab items-center justify-center px-2 py-3 active:cursor-grabbing sm:px-5 sm:py-5 lg:px-6 lg:py-6"
                    >
                      <img
                        src={activeCert.image}
                        alt={activeCert.name}
                        draggable="false"
                        className="h-full max-h-full w-full select-none rounded-md object-contain drop-shadow-[0_28px_42px_rgba(0,0,0,0.66)]"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Show previous certificate"
                    className="absolute left-2 sm:left-4 top-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-background/45 text-white/85 shadow-[0_10px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Show next certificate"
                    className="absolute right-2 sm:right-4 top-1/2 z-20 flex h-9 w-9 sm:h-10 sm:w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/12 bg-background/45 text-white/85 shadow-[0_10px_24px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:border-primary/30 hover:bg-primary/10 hover:text-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                </div>

                <div className="relative z-10 mt-4 flex flex-col gap-4 border-t border-white/10 pt-4 md:flex-row md:items-center md:justify-between">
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
                        {String(activeIndex + 1).padStart(2, '0')} / {String(certificates.length).padStart(2, '0')}
                      </p>
                      <h3 className="font-display text-base font-semibold tracking-[0.005em] text-white sm:text-lg">{activeCert.name}</h3>
                      <p className="mt-1 max-w-lg text-sm leading-6 text-gray-400">{activeCert.description}</p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex shrink-0 items-center gap-2" aria-label="Certificate carousel pagination">
                    {certificates.map((cert, index) => (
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
                </div>
              </div>
            </motion.div>
          </div>
        </div>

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
    </section>
  );
};

export default CertificateSection;
