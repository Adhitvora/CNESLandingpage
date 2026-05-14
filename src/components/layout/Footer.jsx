import React from 'react';
import { Dumbbell } from 'lucide-react';
import { FaInstagram, FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-background pt-16 sm:pt-20 pb-8 sm:pb-10 border-t border-primary/20 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[100px] bg-primary/10 blur-[100px] pointer-events-none"></div>

      <div className="container-responsive relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12 lg:mb-16">
          <div className="sm:col-span-2">
            <a href="#top" className="flex items-center gap-2 mb-6 group">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/24 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
                <Dumbbell className="text-primary w-6 h-6" />
              </div>
              <span className="font-display font-semibold text-3xl tracking-[0.02em] text-white">
                CN<span className="text-primary">ES</span>
              </span>
            </a>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              The gold standard in personal training certification. Elevate your career with evidence-based education and elite coaching protocols.
            </p>
            <div className="flex items-center gap-4">
              {[FaInstagram, FaTwitter, FaLinkedin, FaFacebook].map((Icon, i) => (
                <a key={i} href="#top" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary/20 hover:text-primary hover:border-primary transition-all duration-300 border border-white/10 text-gray-400">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm tracking-[0.08em] mb-6 text-primary">Programs</h4>
            <ul className="space-y-4">
              {['Certified Personal Trainer', 'Elite Nutrition Coach', 'Strength & Conditioning', 'Online Coaching Cert'].map((item) => (
                <li key={item}>
                  <a href="#top" className="text-gray-400 hover:text-white transition-colors text-sm font-medium tracking-[0.02em]">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm tracking-[0.08em] mb-6 text-primary">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Success Stories', 'Blog', 'Contact Support', 'Careers'].map((item) => (
                <li key={item}>
                  <a href="#top" className="text-gray-400 hover:text-white transition-colors text-sm font-medium tracking-[0.02em]">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-5">
          <p className="text-gray-500 text-xs font-medium tracking-[0.08em] text-center md:text-left">
            &copy; {new Date().getFullYear()} CNES Certification. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 text-xs font-medium tracking-[0.08em] text-gray-500">
            <a href="#top" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#top" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
