import React from 'react';
import { ReactLenis } from 'lenis/react';
import HeroSection from './components/sections/HeroSection';
import TransformationSection from './components/sections/TransformationSection';
import FeaturesSection from './components/sections/FeaturesSection';
import EnrollmentCTASection from './components/sections/EnrollmentCTASection';
import OfferStackSection from './components/sections/OfferStackSection';
import CertificateSection from './components/sections/CertificateSection';
import CareerSection from './components/sections/CareerSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import LeadForm from './components/forms/LeadForm';
import FAQSection from './components/sections/FAQSection';
import CTASection from './components/sections/CTASection';
import './index.css';

function App() {
  return (
    <ReactLenis root>
      <div className="min-h-screen overflow-x-hidden bg-background text-text selection:bg-primary selection:text-background flex flex-col">
       
        <main className="flex-grow">
          <HeroSection />
          <TransformationSection />
          <FeaturesSection />
      
          <OfferStackSection />
          <CertificateSection />
          <CareerSection />
          <TestimonialsSection />
          <FAQSection />
          <EnrollmentCTASection
            eyebrow="Priority Admission"
            title="Secure Your Seat Now"
            description="Claim your place in the next guided CNES-CPT cohort before enrollment closes."
          />
          <LeadForm />
          <CTASection />
        </main>
      
      </div>
    </ReactLenis>
  );
}

export default App;
