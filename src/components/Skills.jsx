import { useRef } from 'react';
import { Monitor, Server, Database, Wrench, Cloud, CheckCircle2 } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SKILL_GROUPS, TECH_STACK_TAGS } from '../data/portfolioData';

const GROUP_STYLES = {
  blue: {
    icon: Monitor,
    color: 'from-blue-600/12 to-blue-500/5',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400 bg-blue-500/10',
  },
  cyan: {
    icon: Server,
    color: 'from-cyan-600/12 to-cyan-500/5',
    border: 'border-cyan-500/20',
    iconColor: 'text-cyan-400 bg-cyan-500/10',
  },
  violet: {
    icon: Database,
    color: 'from-violet-600/12 to-violet-500/5',
    border: 'border-violet-500/20',
    iconColor: 'text-violet-400 bg-violet-500/10',
  },
  amber: {
    icon: Wrench,
    color: 'from-amber-600/12 to-amber-500/5',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400 bg-amber-500/10',
  },
};

const ICON_BY_KEY = {
  monitor: Monitor,
  server: Server,
  database: Database,
  wrench: Wrench,
  cloud: Cloud,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.12);

  return (
    <section id="skills" className="scroll-mt-20 py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-blue-400 text-sm mb-2">// WHAT I USE</p>
          <h2 className="section-title text-gradient">Skills &amp; Technologies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Core technologies and engineering practices I use to build production-ready web and mobile applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map(({ title, iconKey, accent, summary, skills }, gi) => {
            const style = GROUP_STYLES[accent] || GROUP_STYLES.blue;
            const Icon = ICON_BY_KEY[iconKey] || style.icon;
            return (
              <div
                key={title}
                className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-7 bg-gradient-to-br ${style.color} border ${style.border}
                  flex flex-col transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${gi * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2.5 rounded-xl ${style.iconColor} shrink-0`}>
                    <Icon size={20} />
                  </div>
                  <h3 className="text-text-primary font-bold text-lg">{title}</h3>
                </div>
                <p className="text-text-muted text-sm leading-relaxed mb-5">{summary}</p>
                <ul className="space-y-2.5 mt-auto">
                  {skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2.5 text-sm text-text-secondary font-medium">
                      <CheckCircle2 size={15} className="text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Technology badge cloud */}
        <div
          className={`mt-14 text-center transition-all duration-700 delay-300 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="font-mono text-text-muted text-sm mb-5">// TECH STACK AT A GLANCE</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {TECH_STACK_TAGS.map((tech) => (
              <span key={tech} className="skill-badge cursor-default">{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
