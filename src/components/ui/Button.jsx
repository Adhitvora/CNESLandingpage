import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  icon,
  withGlow = false,
  ...props 
}, ref) => {
  const baseStyles = "relative inline-flex items-center justify-center text-center font-sans font-semibold uppercase tracking-[0.075em] transition-all duration-500 rounded-full overflow-hidden touch-manipulation";
  
  const variants = {
    primary: "bg-gold-gradient text-background hover:-translate-y-0.5 hover:shadow-gold-glow",
    secondary: "bg-surface border border-white/10 text-text hover:bg-white/[0.07]",
    outline: "border border-primary/55 text-primary-light hover:bg-primary/10",
    ghost: "text-text hover:text-primary hover:bg-white/5",
  };
  
  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4",
  };

  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {withGlow && (
        <span className="absolute inset-0 bg-primary/10 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-500" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <span className="ml-2">{icon}</span>}
      </span>
    </motion.button>
  );
});

Button.displayName = "Button";

export default Button;
