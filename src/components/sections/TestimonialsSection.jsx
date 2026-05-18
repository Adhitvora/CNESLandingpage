import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, EffectCoverflow, Autoplay } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import AnimatedGradientText from '../ui/AnimatedGradientText';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const testimonials = [
  {
    id: 1,
    name: "Sadhana Singh",
    role: "CNES-CPT Graduate",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    quote: "I'm Sadhana Singh, and I recently completed my Certificate in Personal Training from CNES. It was a wonderful experience—the course was informative, practical, and delivered with a high level of professionalism. The trainers and team were very supportive throughout."
  },
  {
    id: 2,
    name: "Aparna",
    role: "Indore",
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    quote: "I am Aparna from Indore and recently completed my Fitness Trainer Course. The course was very well-structured, practical, and full of valuable knowledge. Team support was excellent."
  },
  {
    id: 3,
    name: "CNES-CPT Student",
    role: "Personal Training Graduate",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    quote: "Joining CNES for the CPT course was one of the best decisions I’ve made. The way Babul Sir explains everything—it just clicks. It wasn’t about passing; it was about truly understanding fitness."
  },
  {
    id: 4,
    name: "Deepanshu",
    role: "Personal Trainer Course Graduate",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    quote: "Hey, my name is Deepanshu. I completed my Personal Trainer course from CNES and it was an amazing experience. The course structure and guidance were very helpful."
  }
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-32 bg-background relative border-y border-white/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-primary/5 blur-[150px] pointer-events-none"></div>

      <div className="container-responsive relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-20">
          <p className="editorial-label mb-4">
            PROVEN SUCCESS
          </p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-[0.005em] mb-6 text-white leading-[1.03]"
          >
            Stories of <br />
            <AnimatedGradientText>transformation.</AnimatedGradientText>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative -mx-4 px-4 sm:mx-0 sm:px-4"
        >
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="w-full max-w-5xl !pb-14 sm:!pb-20"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="!w-[88vw] max-w-xl sm:!w-[560px]">
                <div className="bg-surface border border-primary/14 rounded-2xl p-6 sm:p-8 md:p-12 relative mt-10 sm:mt-12 group shadow-[0_22px_60px_rgba(0,0,0,0.3)]">
                  {/* Quote Icon */}
                  <div className="absolute -top-6 right-6 text-primary/10 transition-colors duration-500 group-hover:text-primary/20">
                    <Quote className="w-16 h-16 sm:w-20 sm:h-20" fill="currentColor" />
                  </div>
                  
                  {/* Avatar */}
                  <div className="absolute -top-10 sm:-top-12 left-6 sm:left-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-primary/70 overflow-hidden shadow-[0_16px_34px_rgba(0,0,0,0.34)] bg-background">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  <div className="pt-10 sm:pt-12 relative z-10">
                    <div className="flex gap-1 mb-6">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
                    </div>
                    
                    <p className="text-base md:text-xl text-gray-300 leading-relaxed mb-7 md:mb-8 italic">
                      "{testimonial.quote}"
                    </p>
                    
                    <div className="border-t border-white/10 pt-6">
                      <h4 className="font-display font-semibold text-lg sm:text-xl text-white tracking-[0.005em]">{testimonial.name}</h4>
                      <p className="text-primary text-sm tracking-[0.08em] mt-1 font-medium">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
