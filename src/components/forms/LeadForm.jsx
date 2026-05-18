import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm as useHookForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CheckCircle2, Loader2, Send, PhoneCall } from 'lucide-react';
import Button from '../ui/Button';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const formSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  city: z.string().min(2, 'City is required'),
  experience: z.string().min(1, 'Please select your experience level'),
  courseInterest: z.string().min(1, 'Please select a course'),
  message: z.string().optional(),
});

const API_BASE_URL = process.env.REACT_APP_API_URL || '';

const EXPERIENCE_LABELS = {
  beginner: 'Beginner (Personal Interest)',
  intermediate: 'Intermediate (Enthusiast)',
  advanced: 'Advanced (Current Trainer)',
};

const COURSE_LABELS = {
  cpt: 'Certified Personal Trainer',
  nutrition: 'Elite Nutrition Coach',
  master: 'Master Trainer Bundle',
};

const LeadForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useHookForm({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const payload = {
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        city: data.city,
        experience: EXPERIENCE_LABELS[data.experience] || data.experience,
        course: COURSE_LABELS[data.courseInterest] || data.courseInterest,
        message: data.message || '',
      };
      const response = await fetch(`${API_BASE_URL}/api/leads/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to submit form');
      }

      setIsSuccess(true);
      reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = "w-full bg-background border border-white/10 rounded-lg px-4 sm:px-5 py-3.5 sm:py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300";
  const labelClass = "block text-xs font-medium tracking-[0.08em] text-gray-400 mb-2";
  const errorClass = "text-red-500 text-xs mt-1 absolute -bottom-5 left-0";

  return (
    <section id="enroll" className="py-16 sm:py-20 lg:py-32 bg-surface relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/90 to-surface pointer-events-none" />

      <div className="container-responsive relative z-10">
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-center">
          
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5 lg:mb-6">
                <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center bg-primary/10">
                  <PhoneCall className="w-5 h-5 text-primary" />
                </div>
                <p className="editorial-label">
                  Free career consultation
                </p>
              </div>
              
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.005em] mb-5 lg:mb-6 text-white leading-[1.03]">
                Take the <br />
                <AnimatedGradientText>first step.</AnimatedGradientText>
              </h2>
              <p className="text-gray-400 text-base lg:text-lg mb-8 lg:mb-10 leading-relaxed max-w-md">
                Speak with an enrollment advisor to discuss your career goals, course details, and how CNES can help you become an elite fitness professional.
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                {[
                  'Instant syllabus & fee structure access', 
                  'Guidance on global career opportunities', 
                  'Details on enrollment bonuses'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="text-white font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-background border border-primary/16 rounded-2xl p-5 sm:p-8 md:p-12 relative shadow-[0_24px_70px_rgba(0,0,0,0.32)]"
          >
            {/* Top gold line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-background/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center p-8 text-center z-20"
              >
                <div className="w-24 h-24 bg-primary/10 rounded-full border-2 border-primary/25 flex items-center justify-center mb-6 shadow-[0_18px_44px_rgba(0,0,0,0.28)]">
                  <CheckCircle2 className="w-12 h-12 text-primary" />
                </div>
                <h3 className="font-display text-3xl font-semibold text-white mb-2">Request received</h3>
                <p className="text-gray-400 max-w-sm mb-8">An enrollment advisor will contact you shortly to schedule your free career consultation.</p>
                <Button onClick={() => setIsSuccess(false)} variant="outline" className="px-8">Close</Button>
              </motion.div>
            ) : null}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 md:space-y-8">
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div className="relative">
                  <label className={labelClass}>Full Name</label>
                  <input type="text" {...register('fullName')} className={inputClass} placeholder="John Doe" />
                  {errors.fullName && <p className={errorClass}>{errors.fullName.message}</p>}
                </div>
                
                <div className="relative">
                  <label className={labelClass}>Email Address</label>
                  <input type="email" {...register('email')} className={inputClass} placeholder="john@example.com" />
                  {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div className="relative">
                  <label className={labelClass}>Phone Number</label>
                  <input type="tel" {...register('phone')} className={inputClass} placeholder="+1 (555) 000-0000" />
                  {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                </div>
                
                <div className="relative">
                  <label className={labelClass}>City / Region</label>
                  <input type="text" {...register('city')} className={inputClass} placeholder="New York, NY" />
                  {errors.city && <p className={errorClass}>{errors.city.message}</p>}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <div className="relative">
                  <label className={labelClass}>Fitness Experience</label>
                  <select {...register('experience')} className={`${inputClass} appearance-none bg-background`}>
                    <option value="" disabled>Select Level</option>
                    <option value="beginner">Beginner (Personal Interest)</option>
                    <option value="intermediate">Intermediate (Enthusiast)</option>
                    <option value="advanced">Advanced (Current Trainer)</option>
                  </select>
                  {errors.experience && <p className={errorClass}>{errors.experience.message}</p>}
                </div>
                
                <div className="relative">
                  <label className={labelClass}>Course of Interest</label>
                  <select {...register('courseInterest')} className={`${inputClass} appearance-none bg-background`}>
                    <option value="" disabled>Select Course</option>
                    <option value="cpt">Certified Personal Trainer</option>
                    <option value="nutrition">Elite Nutrition Coach</option>
                    <option value="master">Master Trainer Bundle</option>
                  </select>
                  {errors.courseInterest && <p className={errorClass}>{errors.courseInterest.message}</p>}
                </div>
              </div>

              <div className="relative">
                <label className={labelClass}>Goals / Questions (Optional)</label>
                <textarea 
                  {...register('message')} 
                  className={`${inputClass} resize-none h-24`} 
                  placeholder="Tell us what you want to achieve..."
                ></textarea>
              </div>

              <Button 
                type="submit" 
                className="w-full min-h-[56px] sm:h-16 text-base sm:text-lg tracking-[0.075em] font-semibold" 
                disabled={isSubmitting}
                withGlow
              >
                {isSubmitting ? (
                  <><Loader2 className="w-6 h-6 animate-spin mr-3" /> Processing...</>
                ) : (
                  <><Send className="w-6 h-6 mr-3" /> Request Callback</>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
