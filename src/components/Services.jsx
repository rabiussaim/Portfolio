import { useRef } from 'react';
import { Layers, Monitor, Server, Database, Smartphone, Wrench, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = {
  layers: Layers,
  monitor: Monitor,
  server: Server,
  database: Database,
  smartphone: Smartphone,
  wrench: Wrench,
};

const SERVICE_ACCENTS = {
  blue: {
    icon: 'text-blue-400 bg-blue-500/10',
    border: 'border-blue-500/20',
    gradient: 'from-blue-600/10 to-blue-500/5',
  },
  cyan: {
    icon: 'text-cyan-400 bg-cyan-500/10',
    border: 'border-cyan-500/20',
    gradient: 'from-cyan-600/10 to-cyan-500/5',
  },
  violet: {
    icon: 'text-violet-400 bg-violet-500/10',
    border: 'border-violet-500/20',
    gradient: 'from-violet-600/10 to-violet-500/5',
  },
  amber: {
    icon: 'text-amber-400 bg-amber-500/10',
    border: 'border-amber-500/20',
    gradient: 'from-amber-600/10 to-amber-500/5',
  },
};

export default function Services({ onSelectService }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.12);

  return (
    <section id="services" className="scroll-mt-20 py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-blue-400 text-sm mb-2">// HOW I CAN HELP</p>
          <h2 className="section-title text-gradient">Services</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Practical full-stack engineering services tailored for startups, agencies, and freelance clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(({ id, title, iconKey, accent, description, deliverables }, idx) => {
            const Icon = SERVICE_ICONS[iconKey] || Layers;
            const style = SERVICE_ACCENTS[accent] || SERVICE_ACCENTS.blue;

            return (
              <article
                key={id}
                className={`glass-card glass-card-hover rounded-2xl p-6 sm:p-7 bg-gradient-to-br ${style.gradient} border ${style.border}
                  flex flex-col transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${style.icon}`}>
                  <Icon size={22} />
                </div>

                <h3 className="text-text-primary font-bold text-lg mb-2.5">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed mb-5 flex-1">{description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {deliverables.map((item) => (
                    <span key={item} className="skill-badge text-xs">{item}</span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService?.(title)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-cyan-400 transition-colors cursor-pointer self-start group"
                >
                  <span>Discuss this service</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
