import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const faqs = [
  {
    question: "Is the CNES certification globally recognized?",
    answer: "Yes, the CNES certification is NCCA accredited and universally recognized by top health clubs, private studios, and corporate wellness programs worldwide. It is considered the gold standard in the fitness industry."
  },
  {
    question: "Do I need prior experience to enroll?",
    answer: "No prior experience is necessary, though a passion for fitness and learning is required. Our curriculum takes you from foundational concepts to advanced biomechanics and programming in a structured, easy-to-follow format."
  },
  {
    question: "How long does it take to complete the program?",
    answer: "Most students complete the program in 10-12 weeks studying part-time (5-8 hours per week). However, you get lifetime access and can complete it completely at your own pace."
  },
  {
    question: "Is there a practical component to the exam?",
    answer: "Yes, unlike basic multiple-choice certifications, our final exam includes a practical video submission where you must demonstrate your ability to assess movement and coach exercises safely and effectively."
  },
  {
    question: "What support do I get after certifying?",
    answer: "Graduates gain access to our exclusive alumni network, monthly continuing education webinars, done-for-you business templates, and priority job placement assistance with our partner gyms."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-32 bg-background relative border-y border-white/5">
      <div className="absolute left-0 bottom-0 w-1/2 h-1/2 bg-primary/5 blur-[120px] pointer-events-none"></div>

      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-14 lg:mb-16">
          <p className="editorial-label mb-4">
            CLARITY & CONFIDENCE
          </p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.005em] mb-6 text-white leading-[1.03]"
          >
            Frequently asked <br />
            <AnimatedGradientText>questions.</AnimatedGradientText>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`border border-white/10 rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'bg-surface border-primary/24 shadow-[0_18px_42px_rgba(0,0,0,0.22)]' : 'bg-surface/50 hover:bg-surface hover:border-white/20'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex items-center justify-between gap-4 w-full p-5 sm:p-6 text-left"
                >
                  <span className={`font-display text-base sm:text-lg font-medium tracking-[0.005em] transition-colors ${isOpen ? 'text-primary' : 'text-white'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors border ${isOpen ? 'bg-primary/10 border-primary text-primary' : 'bg-background border-white/10 text-gray-400'}`}>
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-5 sm:p-6 pt-0 text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
