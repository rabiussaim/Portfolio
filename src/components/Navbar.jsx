import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, Code2, Layers, BookOpen, Briefcase, Mail, Home, Sparkles, Award
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { PROFILE } from '../data/portfolioData';

const navItems = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: BookOpen },
  { id: 'services', label: 'Services', icon: Sparkles },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'certifications', label: 'Certificates', icon: Award },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Activate Contact when scrolled near the bottom of the document
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPos = window.scrollY + 130;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-nav)] backdrop-blur-xl border-b border-border-primary shadow-lg shadow-black/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="font-mono text-xl font-bold text-gradient cursor-pointer"
            aria-label="Scroll to top"
          >
            {PROFILE.brand}
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={`nav-link text-sm ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-primary text-sm"
              >
                <span>Hire Me</span>
              </button>
            </div>
          </div>

          {/* Mobile header controls */}
          <div className="flex lg:hidden items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              className="p-2 rounded-lg text-text-muted hover:text-text-primary transition-colors cursor-pointer"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <div
          id="mobile-nav-menu"
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-[34rem] opacity-100 mt-4' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="glass-card rounded-xl p-3 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-500/15 text-blue-400'
                      : 'text-text-muted hover:bg-blue-500/10 hover:text-text-primary'
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="btn-primary text-sm mt-1 flex items-center justify-center"
            >
              <span>Hire Me</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
