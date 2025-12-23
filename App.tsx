import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductIntro from './components/ProductIntro';
import FeaturesGrid from './components/FeaturesGrid';
import AnnouncementSection from './components/AnnouncementSection';
import GalleryShowcase from './components/GalleryShowcase';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import FooterMOB from './components/FooterMOB';
import ContactFormMOB from './components/contactFromMob';


const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // 1. Handle Responsive Check
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // 2. Handle Scroll Header State
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // 3. Intersection Observer for standard reveals
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    // Run initial checks
    checkMobile();
    handleScroll();

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    revealElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', checkMobile);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white">
      <Header isScrolled={isScrolled} />
      <main>
        <Hero />
        <ProductIntro />
        <FeaturesGrid />
        <AnnouncementSection />
        <GalleryShowcase />

        {/* Conditional Contact Form Rendering */}
        {isMobile ? <ContactFormMOB /> : <ContactForm />}
      </main>

      {/* Conditional Footer Rendering */}
      {isMobile ? <FooterMOB /> : <Footer />}

      <ChatBot />
    </div>
  );
};

export default App;