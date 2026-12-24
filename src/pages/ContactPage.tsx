import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronRight, Info, Mail, Send } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { SITE_CONFIG } from '../config/site';
import { CopyButton } from '../components/CopyButton';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedInquiry, setPreparedInquiry] = useState<string | null>(null);

  useSEO({
    title: 'Get in Touch — Contact RajYouTubeBox',
    description:
      'Have questions, suggestions, feedback, or collaboration ideas? Contact RajYouTubeBox and RajToolBox Network directly at rajdailytools@gmail.com.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedInquiry(null);
      return;
    }

    const formatted = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Subject: ${subject.trim()}`,
      '',
      'Message:',
      message.trim(),
    ].join('\n');

    setPreparedInquiry(formatted);
  };

  const mailtoHref =
    preparedInquiry
      ? `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(
          `[RajYouTubeBox] ${subject.trim()}`
        )}&body=${encodeURIComponent(preparedInquiry)}`
      : null;

  const inputCls =
    'w-full h-11 px-4 rounded-xl bg-white dark:bg-[#050711]/85 border border-slate-300 dark:border-white/15 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:border-[#00C8FF] focus:outline-none transition-colors';

  return (
    <div className="w-full max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#64748B] dark:text-[#CBD5E1]/70">
          <li>
            <Link to="/" className="hover:text-[#FF0033] dark:hover:text-[#00F5FF]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-semibold text-[#0F172A] dark:text-white">
            Contact
          </li>
        </ol>
      </nav>

      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#FF0033] dark:text-[#00F5FF] mb-2">
          Contact · {SITE_CONFIG.networkName}
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#0F172A] dark:text-white">
          Get in Touch
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
          Have questions, suggestions, feedback, or collaboration ideas? We would love to hear from
          you.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 glass-panel rounded-3xl border border-slate-200 dark:border-white/12 p-6 sm:p-8 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-bold text-[#0F172A] dark:text-white mb-2"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={inputCls}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-[#FF0033] dark:text-[#FF5E7E] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-bold text-[#0F172A] dark:text-white mb-2"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[#FF0033] dark:text-[#FF5E7E] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-bold text-[#0F172A] dark:text-white mb-2"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Tool suggestion, feedback, or collaboration"
              className={inputCls}
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-[#FF0033] dark:text-[#FF5E7E] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-bold text-[#0F172A] dark:text-white mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about your question, suggestion, or feedback..."
              className="w-full p-4 rounded-xl bg-white dark:bg-[#050711]/85 border border-slate-300 dark:border-white/15 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:border-[#00C8FF] focus:outline-none resize-y transition-colors"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-[#FF0033] dark:text-[#FF5E7E] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full btn-neon-red text-sm font-extrabold whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>Prepare Email Message</span>
          </button>

          {/* Transparent post-validation panel — NEVER fakes automatic server transmission */}
          {preparedInquiry && (
            <div
              role="status"
              className="mt-4 rounded-2xl bg-slate-50 dark:bg-[#050711]/85 border border-slate-200 dark:border-[#00C8FF]/35 p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#0F172A] dark:text-white leading-relaxed">
                  <strong>Validated locally — not automatically sent.</strong> Because this site
                  runs without a server-side email delivery backend, please click{' '}
                  <em>Open Email Client</em> below or copy your message and email{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-mono font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                  .
                </div>
              </div>

              <pre className="p-3 rounded-xl bg-white dark:bg-[#080D24] border border-slate-200 dark:border-white/10 text-xs font-mono text-[#475569] dark:text-[#CBD5E1] whitespace-pre-wrap overflow-x-auto">
                {preparedInquiry}
              </pre>

              <div className="flex flex-wrap items-center gap-2.5">
                <CopyButton text={preparedInquiry} label="Copy Message" />
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF0033] hover:bg-[#D9002B] text-white text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email Client</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </form>

        {/* Direct Official Email & Notes */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="glass-panel rounded-3xl border border-slate-200 dark:border-[#00C8FF]/30 p-6 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FF0033]/15 text-[#FF0033] dark:text-[#FF5E7E] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-extrabold text-[#0F172A] dark:text-white">
              Official Contact Email
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed">
              Send suggestions, feedback, bug reports, or collaboration requests directly to:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-block font-mono text-sm sm:text-[15px] font-bold text-[#FF0033] dark:text-[#00F5FF] hover:underline break-all"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            <div className="pt-3 border-t border-slate-200 dark:border-white/10 text-xs text-[#64748B] dark:text-[#94A3B8] space-y-1">
              <p>
                Founder:{' '}
                <Link
                  to="/about-founder"
                  className="font-bold text-[#0F172A] dark:text-white hover:text-[#FF0033] dark:hover:text-[#00F5FF]"
                >
                  {SITE_CONFIG.founder}
                </Link>
              </p>
              <p>
                Parent Network:{' '}
                <a
                  href={SITE_CONFIG.parentNetworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0284C7] dark:text-[#38BDF8] hover:underline"
                >
                  RajToolBox.com
                </a>
              </p>
            </div>
          </div>

          <div className="glass-panel rounded-3xl border border-slate-200 dark:border-white/12 p-6 space-y-2.5">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#0284C7] dark:text-[#00F5FF] shrink-0 mt-0.5" />
              <div className="text-xs text-[#475569] dark:text-[#CBD5E1]/85 leading-relaxed space-y-1.5">
                <p className="font-bold text-[#0F172A] dark:text-white">
                  Note Regarding YouTube Accounts
                </p>
                <p>
                  RajYouTubeBox is an independent creator tools platform and cannot assist with
                  YouTube account recovery, copyright strikes, AdSense payouts, or Partner Program
                  approvals. For account-specific issues, contact official YouTube Support.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
