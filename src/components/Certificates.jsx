import { useMemo, useRef, useState } from 'react';
import {
  Award, Calendar, Eye, Download, ExternalLink, ShieldAlert, ChevronDown, ChevronUp
} from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { CERTIFICATES, CERTIFICATE_CATEGORIES } from '../data/certificatesData';
import CertificateViewerModal from './CertificateViewerModal';

const INITIAL_VISIBLE = 6;

export default function Certificates() {
  const ref = useRef(null);
  const inView = useInView(ref, 0.1);
  const [selectedCategory, setSelectedCategory] = useState('All Certificates');
  const [showAll, setShowAll] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(null);

  const availableCategories = useMemo(() => {
    const present = new Set(CERTIFICATES.map((c) => c.category));
    return CERTIFICATE_CATEGORIES.filter(
      (cat) => cat === 'All Certificates' || present.has(cat)
    );
  }, []);

  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All Certificates') return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  const visibleCertificates = useMemo(() => {
    if (showAll || filteredCertificates.length <= INITIAL_VISIBLE) {
      return filteredCertificates;
    }
    return filteredCertificates.slice(0, INITIAL_VISIBLE);
  }, [filteredCertificates, showAll]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setShowAll(false);
  };

  return (
    <section id="certifications" className="scroll-mt-20 py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--section-tint)] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-blue-400 text-sm mb-2">// VERIFIED CREDENTIALS</p>
          <h2 className="section-title text-gradient">Certifications &amp; Achievements</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Official industry certifications and completed technical training programs.
          </p>
        </div>

        {/* Dynamic Category Filters */}
        {availableCategories.length > 2 && (
          <div
            className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
            role="group"
            aria-label="Filter certificates by category"
          >
            {availableCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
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
        )}

        {/* Responsive 3 / 2 / 1 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCertificates.map((cert, idx) => (
            <article
              key={cert.id}
              className={`glass-card glass-card-hover rounded-2xl overflow-hidden border border-border-primary flex flex-col
                transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              {/* Certificate Preview */}
              <div className="relative aspect-[4/3] bg-white overflow-hidden border-b border-border-primary group">
                {cert.fileType === 'pdf' ? (
                  <iframe
                    src={`${cert.fileUrl}#page=1&view=Fit&toolbar=0&navpanes=0&scrollbar=0`}
                    title={`${cert.title} preview`}
                    loading="lazy"
                    tabIndex={-1}
                    className="w-full h-full border-0 pointer-events-none select-none"
                  />
                ) : (
                  <img
                    src={cert.fileUrl}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    className="w-full h-full object-contain bg-white"
                  />
                )}

                {/* Clickable Overlay */}
                <button
                  type="button"
                  onClick={() => setViewerIndex(idx)}
                  aria-label={`View full certificate: ${cert.title}`}
                  className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/35 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900/90 text-white text-xs font-semibold shadow-lg">
                    <Eye size={14} />
                    <span>Open Full View</span>
                  </span>
                </button>

                {/* Category & Privacy Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-slate-900/85 text-cyan-300 backdrop-blur-sm">
                    {cert.technology}
                  </span>
                  {cert.sensitive && (
                    <span
                      title={cert.sensitiveReason}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-950/90 text-amber-300 border border-amber-500/40 backdrop-blur-sm"
                    >
                      <ShieldAlert size={11} />
                      <span>Sensitive</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start gap-2.5 mb-2">
                  <Award size={18} className="text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <h3 className="text-text-primary font-bold text-base leading-snug">
                    {cert.title}
                  </h3>
                </div>

                <p className="text-text-secondary text-sm font-medium mb-3">{cert.issuer}</p>

                <div className="mt-auto space-y-1.5 text-xs text-text-muted">
                  <p className="flex items-center gap-1.5 font-mono">
                    <Calendar size={13} className="text-cyan-400 shrink-0" aria-hidden="true" />
                    <span>Issued: {cert.date}</span>
                  </p>
                  {cert.credentialId && (
                    <p className="font-mono truncate" title={cert.credentialId}>
                      Credential ID: <span className="text-text-secondary">{cert.credentialId}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Card Actions */}
              <div className="px-6 py-4 border-t border-border-primary flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setViewerIndex(idx)}
                  className="btn-primary flex-1 min-w-[120px] flex items-center justify-center gap-1.5 text-xs py-2.5 px-3"
                >
                  <Eye size={14} />
                  <span>View Certificate</span>
                </button>

                <a
                  href={cert.fileUrl}
                  download={cert.fileName}
                  className="btn-outline flex items-center justify-center gap-1.5 text-xs py-2.5 px-3.5"
                  aria-label={`Download ${cert.title}`}
                  title="Download Certificate"
                >
                  <Download size={14} />
                  <span>Download</span>
                </a>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-blue-400 py-1.5 transition-colors"
                  >
                    <ExternalLink size={13} />
                    <span>Verify Credential</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Show More / Show Less */}
        {filteredCertificates.length > INITIAL_VISIBLE && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-outline inline-flex items-center gap-2 text-sm"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span>Show More ({filteredCertificates.length - INITIAL_VISIBLE} more)</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Viewer */}
      <CertificateViewerModal
        certificates={visibleCertificates}
        activeIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onChangeIndex={setViewerIndex}
      />
    </section>
  );
}
