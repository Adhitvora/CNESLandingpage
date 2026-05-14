import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import Logo from "../../assets/Logo.png";

const navLinks = [
  { name: 'Certifications', href: '#certifications' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToEnroll = () => {
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/90 backdrop-blur-xl border-b border-primary/20 py-2.5 sm:py-3 lg:py-4 shadow-[0_4px_30px_rgba(212,175,55,0.05)]' : 'bg-transparent py-3 sm:py-4 lg:py-6'
      }`}
    >
      <div className="container-responsive">
        <div className="flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 group">
           
            <span className="font-display font-semibold text-xl lg:text-2xl tracking-[0.02em] text-white">
            <img
  src={Logo}
  alt="CNES Logo"
  className="h-6 sm:h-9 lg:h-15 object-contain"
/>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="font-sans text-sm font-medium tracking-[0.11em] text-gray-400 hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button size="sm" withGlow onClick={scrollToEnroll} className="font-semibold tracking-[0.085em] text-xs px-6 py-3">Enroll Now</Button>
          </div>

          <button 
            className="lg:hidden flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white hover:text-primary transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/96 backdrop-blur-xl border-b border-primary/20 overflow-hidden shadow-2xl"
          >
            <div className="container-responsive py-5 flex max-h-[calc(100vh-72px)] flex-col gap-2 overflow-y-auto">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="font-sans text-base font-medium tracking-[0.08em] text-white hover:text-primary transition-colors py-4 border-b border-white/5"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 pb-2">
                <Button onClick={scrollToEnroll} className="w-full font-semibold tracking-[0.085em] text-sm min-h-[52px]" withGlow>Enroll Now</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
