import { useEffect, useState } from 'react';
import {
  Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader, Copy, Check, ExternalLink
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    color: 'text-blue-400',
    bg: 'from-blue-600/15 to-blue-500/5',
    border: 'border-blue-500/20',
    copyable: true,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: PROFILE.phone,
    href: PROFILE.phoneHref,
    color: 'text-cyan-400',
    bg: 'from-cyan-600/15 to-cyan-500/5',
    border: 'border-cyan-500/20',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: PROFILE.location,
    href: PROFILE.locationUrl,
    color: 'text-violet-400',
    bg: 'from-violet-600/15 to-violet-500/5',
    border: 'border-violet-500/20',
    external: true,
  },
];

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact({ prefilledSubject = '' }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState('idle'); // idle | loading | success | mailto | error
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastMailtoHref, setLastMailtoHref] = useState('');

  useEffect(() => {
    if (!prefilledSubject) return;
    setForm((prev) => ({
      ...prev,
      subject: prefilledSubject,
      message:
        prev.message ||
        `Hi Hafiz, I'd like to see a live demo / discuss "${prefilledSubject}".`,
    }));
    setStatus('idle');
  }, [prefilledSubject]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required';
    if (!form.email.trim()) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) nextErrors.message = 'Message is required';
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const buildMailtoHref = () => {
    const subjectText = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
    const bodyText = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    if (PROFILE.contactFormEndpoint) {
      setStatus('loading');
      try {
        const res = await fetch(PROFILE.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('success');
        setForm(INITIAL_FORM);
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // No external backend configured: launch pre-filled email client directly
    const href = buildMailtoHref();
    setLastMailtoHref(href);
    setStatus('mailto');
    window.location.href = href;
  };

  const inputCls = (field) =>
    `w-full bg-[var(--bg-input)] border rounded-xl px-4 py-3 text-text-primary placeholder:text-text-muted/70 text-sm
     focus:outline-none focus:border-blue-500/70 focus:bg-[var(--bg-input-focus)] transition-colors duration-200
     ${errors[field] ? 'border-red-500/70' : 'border-border-primary'}`;

  return (
    <section id="contact" className="scroll-mt-20 py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--section-tint)] to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-blue-400 text-sm mb-2">// GET IN TOUCH</p>
          <h2 className="section-title text-gradient">Contact Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full mx-auto mb-4" />
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I&apos;d love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-xl font-bold text-text-primary mb-6">Let&apos;s Connect</h3>
            {contactInfo.map(({ icon: Icon, label, value, href, color, bg, border, copyable, external }) => (
              <div
                key={label}
                className={`flex items-center justify-between gap-3 glass-card glass-card-hover p-5 rounded-2xl bg-gradient-to-br ${bg} border ${border} group`}
              >
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 min-w-0 flex-1"
                >
                  <div className={`p-3 rounded-xl bg-blue-500/10 ${color} group-hover:scale-105 transition-transform shrink-0`}>
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted mb-0.5">{label}</p>
                    <p className="text-sm text-text-primary font-medium group-hover:text-blue-400 transition-colors truncate">
                      {value}
                    </p>
                  </div>
                </a>
                {copyable && (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="p-2 rounded-lg border border-border-primary text-text-muted hover:text-blue-400 hover:border-blue-500/40 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedEmail ? <Check size={15} className="text-green-400" /> : <Copy size={15} />}
                  </button>
                )}
              </div>
            ))}

            {/* Availability banner */}
            <div className="glass-card p-5 rounded-2xl border border-green-500/25 bg-gradient-to-br from-green-600/10 to-green-400/5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
                <span className="text-green-400 font-semibold text-sm">Currently Available</span>
              </div>
              <p className="text-text-muted text-xs leading-relaxed">
                Open to freelance projects, internships, and full-time opportunities.
                Typical response time: within 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-border-primary">
              {status === 'success' ? (
                <div className="text-center py-12" aria-live="polite">
                  <CheckCircle size={56} className="text-green-400 mx-auto mb-4" />
                  <h3 className="text-text-primary text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-text-muted mb-6">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-outline text-sm"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : status === 'mailto' ? (
                <div className="text-center py-10 space-y-4" aria-live="polite">
                  <CheckCircle size={52} className="text-blue-400 mx-auto" />
                  <h3 className="text-text-primary text-xl font-bold">Opening Your Email Client</h3>
                  <p className="text-text-muted text-sm max-w-md mx-auto">
                    Your message is pre-filled for <span className="text-text-primary font-medium">{PROFILE.email}</span>.
                    If your email app didn&apos;t open automatically, use the button below.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a href={lastMailtoHref} className="btn-primary text-sm inline-flex items-center gap-2">
                      <span>Open Email App</span>
                      <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setStatus('idle');
                      }}
                      className="btn-outline text-sm"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {status === 'error' && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2"
                    >
                      <AlertCircle size={16} className="shrink-0" />
                      <span>Could not submit right now. Please email {PROFILE.email} directly.</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-text-muted mb-1.5" htmlFor="contact-name">
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={inputCls('name')}
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm text-text-muted mb-1.5" htmlFor="contact-email">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={inputCls('email')}
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                          <AlertCircle size={12} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-text-muted mb-1.5" htmlFor="contact-subject">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="Project inquiry, collaboration..."
                      value={form.subject}
                      onChange={handleChange}
                      className={inputCls('subject')}
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-text-muted mb-1.5" htmlFor="contact-message">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`${inputCls('message')} resize-none`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                        <AlertCircle size={12} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    id="contact-submit"
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-text-muted text-xs">
                    Or email directly at{' '}
                    <a href={`mailto:${PROFILE.email}`} className="text-blue-400 hover:underline">
                      {PROFILE.email}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
