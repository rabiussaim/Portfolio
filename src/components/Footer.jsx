import { Mail, Phone, MessageSquare, Heart, ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const socials = [
    { href: `mailto:${PROFILE.email}`, icon: Mail, label: 'Email' },
    { href: PROFILE.phoneHref, icon: Phone, label: 'Phone' },
    ...(PROFILE.githubUrl
      ? [{ href: PROFILE.githubUrl, icon: GitHubIcon, label: 'GitHub', external: true }]
      : []),
    ...(PROFILE.linkedinUrl
      ? [{ href: PROFILE.linkedinUrl, icon: LinkedInIcon, label: 'LinkedIn', external: true }]
      : []),
    { href: '#contact', icon: MessageSquare, label: 'Contact Form' },
  ];

  return (
    <footer className="no-print relative border-t border-border-primary py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-mono text-xl font-bold text-gradient mb-1">{PROFILE.brand}</p>
            <p className="text-text-muted text-sm">{PROFILE.roleTitle} · {PROFILE.location}</p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ href, icon: Icon, label, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                aria-label={label}
                title={label}
                className="w-10 h-10 glass-card rounded-full flex items-center justify-center
                  text-text-muted hover:text-blue-400 hover:border-blue-500/40 transition-all duration-200 hover:scale-110"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={scrollTop}
            className="w-10 h-10 glass-card rounded-full flex items-center justify-center
              text-text-muted hover:text-cyan-400 hover:border-cyan-500/40 transition-all duration-200 hover:scale-110 cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border-primary text-center">
          <p className="text-text-muted text-sm flex items-center justify-center gap-1.5 flex-wrap">
            <span>Built with</span>
            <Heart size={13} className="text-red-400 animate-pulse" aria-hidden="true" />
            <span>by {PROFILE.name} · {new Date().getFullYear()}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
