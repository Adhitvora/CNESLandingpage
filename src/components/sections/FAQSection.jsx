import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const faqs = [
  {
    question: "1. Is the CNES Fitness Certification valid and recognized globally?",
    answer:
      "Yes. The CNES Fitness Certification is globally valid and internationally accredited, including recognition in India. Our programs align with international fitness education standards, allowing certified professionals to confidently pursue career opportunities both in India and abroad."
  },
  {
    question: "2. Can I pay in installments or avail EMI options in India?",
    answer:
      "Yes. Through our secure payment partner Razorpay, you can choose flexible EMI options of 3, 6, 9, 12, 18, or 24 months, subject to your bank’s approval and applicable interest rates. This makes enrollment convenient and financially manageable."
  },
  {
    question: "3. What is the exam format?",
    answer:
      "The final assessment for the CNES Certified Personal Trainer (CPT) program includes multiple evaluation components to assess both theoretical knowledge and practical competency. The assessment consists of: Multiple-Choice Question (MCQ) theory examination, Skill India Assessment & Viva, Practical Assessment, and Case Study."
  },
  {
    question: "4. How many questions are included in the CNES CPT final exam?",
    answer:
      "The final theory examination consists of 100 multiple-choice questions (MCQs)."
  },
  {
    question: "5. What is the passing score for the final exam?",
    answer:
      "Candidates must achieve a minimum score of 70% to successfully pass the final examination."
  },
  {
    question: "6. How many exam attempts are allowed for the CNES CPT?",
    answer:
      "The first two exam attempts are free of cost. From the third attempt onward, an exam resubmission fee of INR 3,800 per attempt applies."
  },
  {
    question: "7. How many chapter quizzes are included in the course?",
    answer:
      "The course includes 20 chapter-wise quizzes designed to reinforce learning and track progress."
  },
  {
    question: "8. What is the quiz structure, passing criteria, and number of attempts?",
    answer:
      "Each quiz contains 10 multiple-choice questions. A minimum score of 70% is required to pass each quiz, and unlimited attempts are provided to support continuous learning and improvement."
  },
  {
    question: "9. What is the duration of the CNES CPT course?",
    answer:
      "The CNES Certified Personal Trainer (CPT) course has an approximate duration of 4 months (GLH 102 hrs, Self Study 204 hrs & TQT 306 hrs), allowing learners to complete both theoretical and practical components effectively."
  },
  {
    question: "10. What is the mode of training?",
    answer:
      "The course is delivered through a Hybrid / Blended Learning model, combining online theory sessions with practical, hands-on training for maximum flexibility and effectiveness."
  },
  {
    question: "11. What is the duration to complete the CNES CPT final exam?",
    answer:
      "You have five (5) months from the date of enrollment to appear for and complete the CNES CPT final exam. If the exam is not attempted within this period, re-registration is required along with a re-registration fee of INR 6,800."
  },
  {
    question: "12. What certifications will I receive after successfully completing the exams?",
    answer:
      "Upon successful completion of all assessments, candidates receive: CNES Certified Personal Trainer (CPT), CPR & AED Certification, Personal Fitness Training Essentials (ACE Approved), and NSQF Level 4 – General Fitness Trainer awarded by SPEFL-SC."
  },
  {
    question: "13. How long is the CNES CPT certification valid?",
    answer:
      "The CNES Certified Personal Trainer (CPT) certification remains valid for two (2) years from the date of course completion."
  },
  {
    question: "14. What are the requirements to renew the CNES CPT certification?",
    answer:
      "To renew the certification every two years, candidates must complete 20 Continuing Education Units (CEUs) through CNES and maintain a valid CPR/AED certification."
  },
  {
    question: "15. What is the CNES CPT certification renewal fee?",
    answer:
      "The standard renewal fee is INR 8,000. However, the fee is fully waived if all CEUs used for renewal are completed through CNES."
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
