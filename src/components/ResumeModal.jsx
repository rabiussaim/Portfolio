import { useEffect } from 'react';
import { X, Printer, Download, Mail, Phone, MapPin } from 'lucide-react';
import {
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  EDUCATION,
  TRAINING,
  CERTIFICATIONS,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-bg-primary border border-border-primary shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-border-primary bg-bg-secondary/60">
          <div>
            <h2 id="resume-modal-title" className="text-base font-bold text-text-primary">
              Curriculum Vitae — {PROFILE.name}
            </h2>
            <p className="text-xs text-text-muted">Print / Save as PDF or download standalone HTML</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-outline text-xs px-3.5 py-2 flex items-center gap-1.5"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
            <a
              href="/documents/Hafiz-Rabi-Us-Saim-CV.pdf"
              download="Hafiz-Rabi-Us-Saim-CV.pdf"
              className="btn-primary text-xs px-3.5 py-2 flex items-center gap-1.5"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-blue-500/10 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="print-only-sheet overflow-y-auto p-6 sm:p-10 bg-white text-slate-900 space-y-6">
          <header className="border-b-2 border-slate-200 pb-4">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{PROFILE.name}</h1>
            <p className="text-blue-700 font-semibold mt-0.5">{PROFILE.roleTitle}</p>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Mail size={13} className="text-blue-600" />
                {PROFILE.email}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={13} className="text-blue-600" />
                {PROFILE.phone}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-blue-600" />
                {PROFILE.location}
              </span>
            </div>
          </header>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 mb-2">
              Summary
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              MERN Stack Developer and Bachelor of Computer Science student (7th Semester) specializing in responsive React.js interfaces, secure Node.js/Express REST APIs, MongoDB data modeling, and AI-driven web &amp; mobile solutions.
            </p>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 mb-2">
              Technical Skills
            </h3>
            <div className="grid sm:grid-cols-2 gap-2 text-sm text-slate-700">
              {SKILL_GROUPS.map((group) => (
                <p key={group.title}>
                  <span className="font-semibold text-slate-900">{group.title}: </span>
                  {group.skills.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 mb-3">
              Featured Projects
            </h3>
            <div className="space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">
                      {project.title}
                      {project.subtitle ? ` — ${project.subtitle}` : ''}
                    </h4>
                    <span className="text-xs font-mono text-slate-500">{project.tech.join(' · ')}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{project.description}</p>
                  <ul className="list-disc list-inside text-xs text-slate-700 mt-1 space-y-0.5">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 mb-2">
              Education
            </h3>
            <div className="space-y-2 text-sm">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <div>
                    <span className="font-semibold text-slate-900">{edu.degree}</span>
                    <span className="text-slate-600"> — {edu.institution} ({edu.affiliation})</span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    {edu.period} · {edu.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 border-b border-slate-200 pb-1 mb-2">
              Training &amp; Certifications
            </h3>
            {TRAINING.map((t) => (
              <p key={t.id} className="text-xs text-slate-700 mb-1.5">
                <strong className="text-slate-900">{t.title}</strong> — {t.org} ({t.type}): {t.details}
              </p>
            ))}
            <p className="text-xs text-slate-700">
              <strong className="text-slate-900">Certifications: </strong>
              {CERTIFICATIONS.join(' · ')}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
