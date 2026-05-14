import React from 'react';
import { motion } from 'framer-motion';
import { Users, GraduationCap, Trophy, Globe } from 'lucide-react';

const stats = [
  { id: 1, name: 'Active Trainers Worldwide', value: '25,000+', icon: Users },
  { id: 2, name: 'Job Placement Rate', value: '98%', icon: Trophy },
  { id: 3, name: 'Hours of Education', value: '150+', icon: GraduationCap },
  { id: 4, name: 'Countries Present', value: '45+', icon: Globe },
];

const StatsSection = () => {
  return (
    <section className="py-10 sm:py-12 bg-surface relative z-30 border-y border-white/5">
      <div className="container-responsive">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-14 h-14 rounded-full bg-background border border-white/5 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300 shadow-glass">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <dt className="text-xs sm:text-sm font-medium text-text-muted leading-relaxed tracking-[0.06em] mb-2">
                  {stat.name}
                </dt>
                <dd className="font-display text-3xl sm:text-4xl font-semibold tracking-[0.005em] text-white group-hover:text-primary transition-colors">
                  {stat.value}
                </dd>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
