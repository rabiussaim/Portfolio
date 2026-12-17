import { useEffect, useState } from 'react';
import { ArrowDown, Mail, Phone, MapPin, FileDown, ChevronRight, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import profilePhoto from '../assets/profile-hafiz.jpg';

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: ((i * 7 + 3) % 6) + 2,
  color: i % 3 === 0 ? '#06b6d4' : i % 3 === 1 ? '#3b82f6' : '#8b5cf6',
  left: (i * 37 + 11) % 100,
  top: (i * 53 + 17) % 100,
  duration: ((i * 13 + 4) % 8) + 5,
  delay: (i * 29) % 5,
}));

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full opacity-20 light:opacity-12"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
}

export default function Hero({ onOpenResume }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = PROFILE.roles[roleIdx];
    let timeout;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 75);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 38);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIdx]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden pb-12">
      {/* Subtle Gradient Orbs */}
      <div className="orb w-96 h-96 bg-blue-600 top-1/4 -left-48 animate-float" />
      <div className="orb w-80 h-80 bg-cyan-500 bottom-1/4 -right-40 animate-float" style={{ animationDelay: '2s' }} />
      <div className="orb w-64 h-64 bg-violet-600 top-3/4 left-1/3 animate-float" style={{ animationDelay: '4s' }} />

      <ParticleField />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 w-full">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — Content */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full text-xs sm:text-sm text-blue-400 font-mono mb-6 border border-blue-500/20">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
              <span>{PROFILE.availability}</span>
            </div>

            {/* Primary H1 */}
            <h1 className="text-[2rem] min-[380px]:text-4xl min-[480px]:text-5xl sm:text-6xl font-black mb-4 leading-tight tracking-tight">
              <span className="text-text-primary block sm:inline">{PROFILE.firstName} </span>
              <span className="text-gradient block sm:inline-block">{PROFILE.lastName}</span>
            </h1>

            {/* Animated role */}
            <div className="h-10 sm:h-12 flex items-center justify-center lg:justify-start mb-5" aria-live="polite">
              <span className="font-mono text-lg sm:text-2xl text-cyan-400">
                {displayed}
                <span
                  aria-hidden="true"
                  className="animate-[blink_0.8s_ease-in-out_infinite] border-r-2 border-cyan-400 ml-1"
                >
                  &nbsp;
                </span>
              </span>
            </div>

            {/* Client-focused introduction */}
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Helping startups and businesses ship{' '}
              <span className="text-blue-400 font-semibold">scalable React &amp; Node.js web apps</span>,{' '}
              clean UI/UX, and{' '}
              <span className="text-cyan-400 font-semibold">AI-integrated solutions</span>.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center lg:justify-start mb-9">
              <button
                type="button"
                id="hero-view-projects"
                onClick={() => scrollToSection('projects')}
                className="btn-primary flex items-center justify-center gap-2 group"
              >
                <span>View Projects</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                type="button"
                id="hero-hire-me"
                onClick={() => scrollToSection('contact')}
                className="btn-outline flex items-center justify-center gap-2"
              >
                <Send size={16} />
                <span>Hire Me</span>
              </button>
              <button
                type="button"
                id="hero-download-resume"
                onClick={onOpenResume}
                className="glass-card hover:border-blue-500/40 text-text-primary px-6 py-3 rounded-[0.625rem] font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <FileDown size={18} className="text-cyan-400" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Contact info pills */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-text-muted text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 hover:text-blue-400 transition-colors"
              >
                <Mail size={15} className="text-blue-400 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-500/60" aria-hidden="true" />
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2 hover:text-cyan-400 transition-colors"
              >
                <Phone size={15} className="text-cyan-400 shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-slate-500/60" aria-hidden="true" />
              <a
                href={PROFILE.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-violet-400 transition-colors"
              >
                <MapPin size={15} className="text-violet-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </a>
            </div>
          </div>

          {/* Right — Profile Portrait */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <div className="relative w-56 sm:w-72 md:w-80 lg:w-[22rem] aspect-square animate-float">
              {/* Soft background glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/30 via-cyan-500/20 to-blue-400/25 blur-2xl opacity-75 light:opacity-45"
              />
              {/* Gradient border container */}
              <div className="relative w-full h-full rounded-3xl p-[3px] bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-600 shadow-2xl shadow-blue-950/30">
                <div className="w-full h-full rounded-[calc(1.5rem-3px)] overflow-hidden bg-bg-secondary">
                  <img
                    src={profilePhoto}
                    alt="Hafiz Rabi-Us-Saim — MERN Stack Developer"
                    width="400"
                    height="400"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 lg:mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="p-2 rounded-full text-text-muted hover:text-blue-400 transition-colors animate-bounce cursor-pointer"
            aria-label="Scroll to About section"
          >
            <ArrowDown size={24} />
          </button>
        </div>
      </div>
    </section>
  );
}
