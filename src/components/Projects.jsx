import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, GitFork, FileText, Brain, Layout, Zap, Eye, X, MessageSquare } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_STYLES = {
  blue: {
    iconBg: 'from-blue-600 to-blue-400',
    gradient: 'from-blue-600/10 to-blue-400/5',
    border: 'border-blue-500/20',
    accentColor: 'text-blue-400',
    badge: 'bg-blue-500/10 text-blue-400 border-blue-500/25',
  },
  cyan: {
    iconBg: 'from-cyan-600 to-cyan-400',
    gradient: 'from-cyan-600/10 to-cyan-400/5',
    border: 'border-cyan-500/20',
    accentColor: 'text-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
  },
  violet: {
    iconBg: 'from-violet-600 to-violet-400',
    gradient: 'from-violet-600/10 to-violet-400/5',
    border: 'border-violet-500/20',
    accentColor: 'text-violet-400',
    badge: 'bg-violet-500/10 text-violet-400 border-violet-500/25',
  },
};

const PROJECT_ICONS = {
  file: FileText,
  brain: Brain,
  layout: Layout,
};

function ProjectModal({ project, onClose, onRequestWalkthrough }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const style = PROJECT_STYLES[project.accent] || PROJECT_STYLES.blue;
  const Icon = PROJECT_ICONS[project.iconKey] || FileText;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-bg-primary border border-border-primary shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl bg-gradient-to-br ${style.iconBg} shadow-lg shrink-0`}>
              <Icon size={24} className="text-white" />
            </div>
            <div>
              <span className={`inline-block text-xs font-mono px-2.5 py-0.5 rounded-full border mb-2 ${style.badge}`}>
                {project.category}
              </span>
              <h3 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-text-primary">
                {project.title}
              </h3>
              {project.subtitle && (
                <p className={`text-sm font-mono mt-0.5 ${style.accentColor}`}>{project.subtitle}</p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-blue-500/10 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-bg-card border border-border-primary">
              <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-1.5">
                Problem
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">{project.problem}</p>
            </div>
            <div className="rounded-xl p-4 bg-bg-card border border-border-primary">
              <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 mb-1.5">
                Solution
              </h4>
              <p className="text-text-secondary text-sm leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
              Key Features
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <Zap size={15} className={`${style.accentColor} mt-0.5 shrink-0`} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-text-muted mb-3">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="skill-badge text-xs">{t}</span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border-primary flex flex-wrap gap-3">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5"
              >
                <span>Open Live Demo</span>
                <ExternalLink size={14} />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onRequestWalkthrough(project.title)}
                className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5"
              >
                <MessageSquare size={15} />
                <span>Request Live Demo / Code</span>
              </button>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex-1 flex items-center justify-center gap-2 text-sm py-2.5"
              >
                <GitFork size={14} />
                <span>View GitHub</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, delay, inView, onInspect, onRequestDemo }) {
  const { id, title, subtitle, category, iconKey, accent, description, highlights, tech, demoUrl, repoUrl } = project;
  const style = PROJECT_STYLES[accent] || PROJECT_STYLES.blue;
  const Icon = PROJECT_ICONS[iconKey] || FileText;

  return (
    <article
      className={`glass-card glass-card-hover rounded-2xl overflow-hidden bg-gradient-to-br ${style.gradient} border ${style.border}
        transition-all duration-700 flex flex-col ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="p-7 sm:p-8 flex-1">
        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${style.iconBg} shadow-lg shrink-0`}>
            <Icon size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <span className={`inline-block text-[11px] font-mono px-2.5 py-0.5 rounded-full border mb-1.5 ${style.badge}`}>
              {category}
            </span>
            <h3 className="text-text-primary font-bold text-xl leading-snug">{title}</h3>
            {subtitle && <p className={`text-sm ${style.accentColor} font-mono mt-0.5`}>{subtitle}</p>}
          </div>
        </div>

        {/* Description */}
        <p className="text-text-muted text-sm leading-relaxed mb-5">{description}</p>

        {/* Highlights */}
        <ul className="space-y-2 mb-6">
          {highlights.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
              <Zap size={14} className={`${style.accentColor} mt-0.5 shrink-0`} />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span key={t} className="skill-badge text-xs">{t}</span>
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-7 sm:px-8 py-5 border-t border-border-primary flex gap-3">
        {demoUrl ? (
          <a
            id={`${id}-demo`}
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5 px-4"
          >
            <span>Live Demo</span>
            <ExternalLink size={14} />
          </a>
        ) : (
          <button
            type="button"
            id={`${id}-details`}
            onClick={() => onInspect(project)}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm py-2.5 px-4"
          >
            <Eye size={15} />
            <span>Case Study</span>
          </button>
        )}

        {repoUrl ? (
          <a
            id={`${id}-github`}
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-1 flex items-center justify-center gap-2 text-sm py-2.5 px-4"
          >
            <GitFork size={14} />
            <span>GitHub</span>
          </a>
        ) : (
          <button
            type="button"
            id={`${id}-request`}
            onClick={() => onRequestDemo(title)}
            className="btn-outline flex-1 flex items-center justify-center gap-2 text-sm py-2.5 px-4"
          >
            <MessageSquare size={14} />
            <span>Request Demo</span>
          </button>
        )}
      </div>
    </article>
  );
}

export default function Projects({ onRequestProjectDemo }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.1);
  const [activeProject, setActiveProject] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...new Set(PROJECTS.map((p) => p.category))],
    []
  );

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const handleRequestWalkthrough = (projectTitle) => {
    setActiveProject(null);
    onRequestProjectDemo?.(projectTitle);
  };

  return (
    <section id="projects" className="scroll-mt-20 py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--section-tint)] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-blue-400 text-sm mb-2">// WHAT I&apos;VE BUILT</p>
          <h2 className="section-title text-gradient">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Real-world projects showcasing full-stack capability, AI integration, and pixel-perfect UI engineering.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12" role="group" aria-label="Filter projects by category">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-md shadow-blue-500/20'
                    : 'glass-card text-text-muted border-border-primary hover:text-text-primary hover:border-blue-500/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={i * 110}
              inView={inView}
              onInspect={setActiveProject}
              onRequestDemo={handleRequestWalkthrough}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onRequestWalkthrough={handleRequestWalkthrough}
      />
    </section>
  );
}
