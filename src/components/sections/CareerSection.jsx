import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const placementPartnerContext = require.context('../../assets/Placement_Partner', false, /\.(png|jpe?g|webp|svg|avif)$/);
const placementPartners = placementPartnerContext.keys().map((key) => ({
  src: placementPartnerContext(key),
  filename: key.replace('./', '')
})).sort((a, b) => a.filename.localeCompare(b.filename));

const usesDarkPartnerSurface = (filename) => (
  ['white', 'light', 'abc'].some((item) => filename.toLowerCase().includes(item))
);

const careers = [
  {
    title: "Personal Trainer",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Work 1-on-1 with clients in premium health clubs or your own private studio."
  },
  {
    title: "Online Coach",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Scale your income and impact by training clients globally from anywhere."
  },
  {
    title: "Gym Owner",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Build your own facility and lead a team of elite fitness professionals."
  },
  {
    title: "Master Trainer",
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Educate and certify the next generation of personal trainers."
  }
];

const CareerSection = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface relative overflow-hidden">
      <div className="container-responsive relative z-10">
        <div className="text-center mb-10 sm:mb-14 lg:mb-16 max-w-3xl mx-auto">
          <p className="editorial-label mb-4">
            LIMITLESS POTENTIAL
          </p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.005em] text-white leading-[1.02] mb-6"
          >
            Build a career <br />
            <AnimatedGradientText>on your terms.</AnimatedGradientText>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {careers.map((career, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[320px] sm:h-[360px] lg:h-[400px] rounded-xl overflow-hidden cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${career.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-xl transition-colors duration-300 z-10" />

              <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end z-20">
                <div className="translate-y-0 lg:translate-y-4 lg:group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold text-xl lg:text-2xl tracking-[0.005em]">
                      {career.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 border border-primary/50">
                      <ArrowUpRight className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {career.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="overflow-hidden relative mt-10 sm:mt-14 lg:mt-16">
          <div className="flex w-max gap-4 md:gap-5 lg:gap-6 animate-[scroll_35s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
            {[...placementPartners, ...placementPartners].map((partner, index) => (
              <div
                key={`${partner.filename}-${index}`}
                className={`w-[170px] h-[80px] shrink-0 rounded-2xl border border-primary/16 backdrop-blur-xl flex items-center justify-center p-4 ${usesDarkPartnerSurface(partner.filename) ? 'bg-surface/90' : 'bg-white'}`}
              >
                <img
                  src={partner.src}
                  alt=""
                  aria-hidden="true"
                  className="object-contain max-h-[44px] transition-all duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerSection;
