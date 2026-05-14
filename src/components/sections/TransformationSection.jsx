import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowUpRight, Trophy, Star } from 'lucide-react';
import Button from '../ui/Button';
import AnimatedGradientText from '../ui/AnimatedGradientText';

const TransformationSection = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-32 bg-background relative overflow-hidden border-y border-white/5 lg:flex lg:items-center lg:min-h-[90vh]">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute right-0 top-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute left-0 bottom-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="container-responsive relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: 40% - Text & CTA */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-5 lg:mb-6">
                <div className="w-8 h-px bg-primary"></div>
                <p className="editorial-label">
                  Your Journey Starts Here
                </p>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-[1.03] mb-5 lg:mb-6 tracking-[0.005em]">
                Millions Of Fitness <br className="hidden md:block" /> Professionals <br />
                <AnimatedGradientText>Started Where You Are.</AnimatedGradientText>
              </h2>

              <p className="text-gray-400 text-base lg:text-lg leading-relaxed mb-7 lg:mb-8 max-w-2xl">
                It takes more than passion to succeed. It requires elite education, unwavering dedication, and a certification that commands respect. Watch your potential unfold as you step through the ultimate transformation journey.
              </p>

              {/* Stats Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 lg:mb-10">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold text-sm">1000+ Success Stories</p>
                    <p className="text-gray-500 text-xs">Proven methodology</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold text-sm">Global Recognition</p>
                    <p className="text-gray-500 text-xs">EREPS Accredited</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-semibold text-sm">Career Opportunities</p>
                    <p className="text-gray-500 text-xs">Job placement support</p>
                  </div>
                </div>
              </div>

              <Button size="lg" withGlow className="w-full sm:w-auto px-8 py-4 font-semibold tracking-[0.075em] text-sm">
                Start Your Journey Now
              </Button>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: 60% - Bento Grid Layout */}
          <div className="lg:col-span-7">
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              className="grid grid-cols-12 gap-4 lg:gap-6 relative"
            >
              {/* Floating Badge */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  show: { opacity: 1, scale: 1 }
                }}
                className="col-span-12 sm:absolute sm:-left-6 lg:-left-12 sm:top-10 z-30 bg-surface/88 backdrop-blur-md border border-primary/20 p-4 rounded-xl shadow-[0_18px_42px_rgba(0,0,0,0.28)] flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                  <Star className="w-6 h-6 text-primary fill-primary" />
                </div>
                <div>
                  <p className="text-white font-semibold text-xl leading-none">4.9/5</p>
                  <p className="text-primary text-xs font-medium tracking-[0.08em]">Top Rated Program</p>
                </div>
              </motion.div>

              {/* Large Dominant Image (YOU BECOME) */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="col-span-12 md:col-span-7 row-span-2 relative rounded-2xl overflow-hidden border border-white/10 group shadow-2xl h-[320px] sm:h-[380px] md:h-full md:min-h-[400px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1567598508481-65985588e295?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Elite Trainer" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-90" />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-colors duration-500 z-10" />
                
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <div className="w-10 h-10 rounded-full bg-primary mb-3 flex items-center justify-center shadow-glow">
                    <Trophy className="w-5 h-5 text-background" />
                  </div>
                  <h3 className="text-white font-semibold text-2xl tracking-[0.005em] mb-1">You Become</h3>
                  <p className="text-gray-300 text-sm font-medium">An elite industry leader commanding respect and premium rates.</p>
                </div>
              </motion.div>

              {/* Medium Image 1 (YOU LEARN) */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="col-span-12 sm:col-span-6 md:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 group shadow-lg h-[180px] sm:h-[200px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Learning" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-2xl transition-colors duration-500 z-10" />
                
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <h3 className="text-primary font-semibold text-sm tracking-[0.08em] mb-1">You Learn</h3>
                  <p className="text-white text-xs font-medium">The science of biomechanics.</p>
                </div>
              </motion.div>

              {/* Medium Image 2 (YOU PRACTICE) */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="col-span-12 sm:col-span-6 md:col-span-5 relative rounded-2xl overflow-hidden border border-white/10 group shadow-lg h-[180px] sm:h-[200px]"
              >
                <img 
                  src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  alt="Practice" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-2xl transition-colors duration-500 z-10" />
                
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <h3 className="text-primary font-semibold text-sm tracking-[0.08em] mb-1">You Practice</h3>
                  <p className="text-white text-xs font-medium">With clear purpose.</p>
                </div>
              </motion.div>

              {/* Horizontal Success Card (YOU IMPACT) */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: { opacity: 1, y: 0 }
                }}
                className="col-span-12 relative rounded-2xl overflow-hidden border border-primary/20 bg-surface group shadow-xl min-h-[132px] md:h-[140px] flex items-center"
              >
                <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2">
                  <img 
                    src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Impact" 
                    className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
                </div>
                
                <div className="relative z-20 px-5 py-5 sm:px-6 md:px-8 w-full flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-primary font-semibold text-xl md:text-2xl tracking-[0.005em] mb-1">You Impact</h3>
                    <p className="text-gray-300 text-sm font-medium max-w-[200px] md:max-w-none">Transform real lives daily.</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:text-background transition-all duration-300 text-primary">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TransformationSection;
