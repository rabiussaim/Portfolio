import { useRef } from 'react';
import { GraduationCap, Briefcase, Calendar, Award } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { EDUCATION, TRAINING, CERTIFICATIONS } from '../data/portfolioData';

const CARD_ACCENTS = {
  blue: {
    color: 'from-blue-600 to-blue-400',
    dot: 'bg-blue-500 ring-blue-500/25',
    border: 'border-blue-500/20',
    bg: 'from-blue-600/10 to-blue-400/5',
    badgeColor: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  },
  violet: {
    color: 'from-violet-600 to-violet-400',
    dot: 'bg-violet-500 ring-violet-500/25',
    border: 'border-violet-500/20',
    bg: 'from-violet-600/10 to-violet-400/5',
    badgeColor: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
  },
  cyan: {
    color: 'from-cyan-600 to-cyan-400',
    dot: 'bg-cyan-500 ring-cyan-500/25',
    border: 'border-cyan-500/20',
    bg: 'from-cyan-600/10 to-cyan-400/5',
    badgeColor: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  },
};

function TimelineCard({ item, delay, inView, isTraining = false }) {
  const { degree, title, institution, org, affiliation, type, period, status, details, skills, accent } = item;
  const displayTitle = isTraining ? title : degree;
  const displaySub = isTraining ? org : institution;
  const displayNote = isTraining ? type : affiliation;
  const style = CARD_ACCENTS[accent] || CARD_ACCENTS.blue;
  const Icon = isTraining ? Award : GraduationCap;

  return (
    <div className="relative pl-7 sm:pl-9">
      {/* Timeline node */}
      <span
        aria-hidden="true"
        className={`absolute -left-[7px] top-7 w-3.5 h-3.5 rounded-full ring-4 ${style.dot}`}
      />
      <div
        className={`glass-card glass-card-hover rounded-2xl p-6 bg-gradient-to-br ${style.bg} border ${style.border}
          transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        <div className="flex flex-wrap items-start gap-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${style.color} shadow-lg shrink-0`}>
            <Icon size={22} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-text-primary font-bold text-lg leading-tight">{displayTitle}</h3>
            <p className="text-text-secondary font-medium text-sm mt-0.5">{displaySub}</p>
            <p className="text-text-muted text-xs mt-0.5">{displayNote}</p>
          </div>
          {period && (
            <div className="flex items-center gap-1.5 text-text-muted text-xs shrink-0 font-mono">
              <Calendar size={12} />
              <span>{period}</span>
            </div>
          )}
        </div>

        {status && (
          <div className="mt-4">
            <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full border ${style.badgeColor}`}>
              {status}
            </span>
          </div>
        )}

        {details && (
          <p className="mt-4 text-text-muted text-sm leading-relaxed">{details}</p>
        )}

        {skills && (
          <div className="flex flex-wrap gap-2 mt-4">
            {skills.map((s) => (
              <span key={s} className="skill-badge text-xs">{s}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.1);

  return (
    <section id="experience" className="scroll-mt-20 py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-blue-400 text-sm mb-2">// MY JOURNEY</p>
          <h2 className="section-title text-gradient">Experience &amp; Education</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-3 gap-10 lg:gap-8">
          {/* Education vertical timeline */}
          <div className="lg:col-span-2">
            <div className={`flex items-center gap-3 mb-6 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}>
              <GraduationCap size={20} className="text-blue-400" />
              <h3 className="text-lg font-bold text-text-primary">Education</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-blue-500/30 to-transparent" />
            </div>
            <div className="border-l-2 border-border-primary ml-2 space-y-6">
              {EDUCATION.map((item, i) => (
                <TimelineCard key={item.id} item={item} delay={i * 120} inView={inView} />
              ))}
            </div>
          </div>

          {/* Training & Certifications column */}
          <div className="space-y-6">
            <div className={`flex items-center gap-3 mb-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100' : 'opacity-0'}`}>
              <Briefcase size={20} className="text-cyan-400" />
              <h3 className="text-lg font-bold text-text-primary">Training</h3>
              <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
            </div>
            <div className="border-l-2 border-border-primary ml-2 space-y-6">
              {TRAINING.map((item, i) => (
                <TimelineCard key={item.id} item={item} delay={200 + i * 120} inView={inView} isTraining />
              ))}
            </div>

            {/* Certifications mini card */}
            <div
              className={`glass-card glass-card-hover rounded-2xl p-6 border border-amber-500/20 bg-gradient-to-br from-amber-600/10 to-amber-400/5
                transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <Award size={18} className="text-amber-400" />
                <h4 className="text-text-primary font-bold">Certifications</h4>
              </div>
              <ul className="space-y-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="flex items-center gap-2.5 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
