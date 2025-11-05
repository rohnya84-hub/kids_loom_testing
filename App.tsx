import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CurriculumSection from './components/CurriculumSection';
import DayCareSection from './components/DayCareSection';
import AdmissionsSection from './components/AdmissionsSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-orange-50 min-h-screen text-gray-800">
      <Header />
      <main>
        <HeroSection />
        <CurriculumSection />
        <DayCareSection />
        <AdmissionsSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;