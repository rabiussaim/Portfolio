import { useEffect, useRef, useState } from 'react';
import {
  X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight,
  Download, Maximize2, Minimize2, ExternalLink, ShieldAlert
} from 'lucide-react';

export default function CertificateViewerModal({
  certificates,
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef(null);
  const touchStartX = useRef(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < certificates.length;
  const cert = isOpen ? certificates[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && certificates.length > 1) {
        onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
      } else if (e.key === 'ArrowRight' && certificates.length > 1) {
        onChangeIndex((activeIndex + 1) % certificates.length);
      }
    };

    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, [isOpen, activeIndex, certificates.length, onClose, onChangeIndex]);

  if (!cert) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + certificates.length) % certificates.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % certificates.length);
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen API is blocked
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || certificates.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-md animate-[fade-in_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-viewer-title"
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/10 bg-slate-900/90 text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 id="certificate-viewer-title" className="font-bold text-sm sm:text-base truncate">
              {cert.title}
            </h3>
            {cert.sensitive && (
              <span
                title={cert.sensitiveReason}
                className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30"
              >
                <ShieldAlert size={12} />
                Privacy Review
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 truncate">
            {cert.issuer} · {cert.date}
            {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
            aria-label="Zoom out"
            title="Zoom out"
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ZoomOut size={18} />
          </button>
          <span className="text-xs font-mono text-slate-300 w-12 text-center select-none">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
            aria-label="Zoom in"
            title="Zoom in"
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ZoomIn size={18} />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            title="Reset zoom"
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer hidden sm:inline-flex"
          >
            <RotateCcw size={16} />
          </button>

          <div className="w-px h-5 bg-white/15 mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold transition-colors"
            >
              <ExternalLink size={14} />
              <span>Verify</span>
            </a>
          )}

          <a
            href={cert.fileUrl}
            download={cert.fileName}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
          >
            <Download size={14} />
            <span className="hidden sm:inline">Download</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            title="Close (Esc)"
            className="p-2 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer ml-1"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Main Preview Stage */}
      <div
        className="relative flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {certificates.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous certificate"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white border border-white/15 shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft size={22} />
          </button>
        )}

        <div
          className="transition-transform duration-200 origin-center w-full max-w-4xl flex items-center justify-center"
          style={{ transform: `scale(${zoom})` }}
        >
          {cert.fileType === 'pdf' ? (
            <div className="w-full h-[72vh] sm:h-[78vh] rounded-xl overflow-hidden bg-white shadow-2xl border border-white/10">
              <iframe
                key={cert.id}
                src={`${cert.fileUrl}#view=FitH`}
                title={cert.title}
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <img
              src={cert.fileUrl}
              alt={`${cert.title} — ${cert.issuer}`}
              className="max-h-[78vh] w-auto rounded-xl shadow-2xl object-contain"
            />
          )}
        </div>

        {certificates.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next certificate"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-slate-900/80 hover:bg-blue-600 text-white border border-white/15 shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight size={22} />
          </button>
        )}
      </div>

      {/* Bottom Counter */}
      {certificates.length > 1 && (
        <div
          className="py-2.5 text-center text-xs font-mono text-slate-400 border-t border-white/10 bg-slate-900/85"
          onClick={(e) => e.stopPropagation()}
        >
          Certificate {activeIndex + 1} of {certificates.length} · Use arrow keys or swipe to navigate
        </div>
      )}
    </div>
  );
}
