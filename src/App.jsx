import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');

  const handleInquiryScroll = (subject) => {
    setContactSubject(subject);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="no-print">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Services onSelectService={(service) => handleInquiryScroll(`Service Inquiry: ${service}`)} />
        <Skills />
        <Projects onRequestProjectDemo={(title) => handleInquiryScroll(`Demo / Source Inquiry: ${title}`)} />
        <Experience />
        <Certificates />
        <Contact prefilledSubject={contactSubject} />
      </main>

      <Footer />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
