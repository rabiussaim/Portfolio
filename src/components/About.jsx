import { useRef } from 'react';
import { GraduationCap, Globe, Zap, Code2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { ABOUT_STATS, LANGUAGES, PROFILE } from '../data/portfolioData';

const STAT_ICONS = {
  code: Code2,
  zap: Zap,
  globe: Globe,
  graduation: GraduationCap,
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.15);

  return (
    <section id="about" className="scroll-mt-20 py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="font-mono text-blue-400 text-sm mb-2">// WHO I AM</p>
          <h2 className="section-title text-gradient">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">
          {/* Left — avatar / decorative */}
          <div
            className={`transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative w-full max-w-xs sm:max-w-sm mx-auto">
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto rounded-2xl overflow-hidden glass-card animate-pulse-glow">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/25 to-cyan-500/25" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center px-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mx-auto mb-4 text-4xl font-black text-white shadow-lg">
                      {PROFILE.initials}
                    </div>
                    <p className="font-mono text-blue-300 text-sm">{PROFILE.handle}</p>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 right-2 sm:-right-4 glass-card px-4 py-2.5 rounded-xl border border-cyan-500/30 shadow-lg">
                <p className="text-xs text-text-muted">Based in</p>
                <p className="text-sm font-semibold text-cyan-400">{PROFILE.location}</p>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div
            className={`transition-all duration-700 delay-150 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="space-y-5 text-text-secondary leading-relaxed">
              <p className="text-lg">
                I&apos;m a <span className="text-blue-400 font-semibold">passionate MERN Stack Developer</span> currently
                pursuing my <span className="text-text-primary font-semibold">Bachelor of Computer Science</span> (7th Semester)
                at Govt. Science College Lahore (PU Affiliated).
              </p>
              <p>
                I specialize in building <span className="text-cyan-400 font-medium">responsive frontends</span> with React.js
                and <span className="text-cyan-400 font-medium">secure, scalable backends</span> with Node.js and Express.
                My focus lies at the intersection of clean code, thoughtful design, and reliable user experiences.
              </p>
              <p>
                Beyond coursework, I&apos;ve completed specialized training in the{' '}
                <span className="text-text-primary font-semibold">Qalam Full Stack Web Development Program</span>, building
                hands-on expertise across the modern web stack, including AI integration.
              </p>

              {/* Languages */}
              <div className="pt-2">
                <p className="text-sm text-text-muted mb-3 font-mono">// Languages Spoken</p>
                <div className="flex gap-3 flex-wrap">
                  {LANGUAGES.map((lang) => (
                    <span key={lang} className="skill-badge">{lang}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 transition-all duration-700 delay-300 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {ABOUT_STATS.map(({ value, label, iconKey }) => {
            const Icon = STAT_ICONS[iconKey] || Code2;
            return (
              <div
                key={label}
                className="glass-card glass-card-hover rounded-2xl p-6 text-center"
              >
                <Icon size={24} className="text-blue-400 mx-auto mb-3" />
                <p className="text-3xl font-black text-gradient mb-1">{value}</p>
                <p className="text-sm text-text-muted">{label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
