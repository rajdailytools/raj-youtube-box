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
    title: 'Contact RajYouTubeBox',
    description:
      'Get in touch with RajYouTubeBox regarding creator tool suggestions, feedback, bug reports, or general inquiries.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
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
    SITE_CONFIG.contactEmail && preparedInquiry
      ? `mailto:${encodeURIComponent(SITE_CONFIG.contactEmail)}?subject=${encodeURIComponent(
          `[RajYouTubeBox] ${subject.trim()}`
        )}&body=${encodeURIComponent(preparedInquiry)}`
      : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-1.5 text-xs text-[#69717C] dark:text-[#9BA3B0]">
          <li>
            <Link to="/" className="hover:text-[#E62117] dark:hover:text-[#FF7770]">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#20242B] dark:text-[#F3F5F8]">
            Contact
          </li>
        </ol>
      </nav>

      <header className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold text-[#E62117] dark:text-[#FF7770] mb-2">
          Feedback &amp; Inquiries
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
          Contact RajYouTubeBox
        </h1>
        <p className="mt-2.5 text-[15px] text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
          Have a suggestion for a new YouTube creator utility, spotted a calculation edge case, or
          want to share feedback? Prepare your inquiry below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 sm:p-7 space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-[#E62117] dark:text-[#FF7770] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-[#E62117] dark:text-[#FF7770] flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Tool suggestion, feedback, or bug report"
              className="w-full h-11 px-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none"
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-[#E62117] dark:text-[#FF7770] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-[#20242B] dark:text-[#F3F5F8] mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share details about your question or suggestion..."
              className="w-full p-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] text-sm text-[#20242B] dark:text-[#F3F5F8] focus:border-[#E62117] focus:outline-none resize-y"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-[#E62117] dark:text-[#FF7770] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>Validate &amp; Prepare Message</span>
          </button>

          {/* Transparent post-validation panel — NEVER pretends message was transmitted without a backend */}
          {preparedInquiry && (
            <div
              role="status"
              className="mt-4 rounded-xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#2A3140] p-4 space-y-3"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#20242B] dark:text-[#F3F5F8] leading-relaxed">
                  <strong>Form validated locally — not automatically transmitted.</strong>{' '}
                  RajYouTubeBox currently runs without a connected email delivery backend, so your
                  message has not been sent automatically. Copy your formatted message below or send
                  it through your configured email client.
                </div>
              </div>

              <pre className="p-3 rounded-lg bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] text-xs font-mono text-[#69717C] dark:text-[#9BA3B0] whitespace-pre-wrap overflow-x-auto">
                {preparedInquiry}
              </pre>

              <div className="flex flex-wrap items-center gap-2.5">
                <CopyButton text={preparedInquiry} label="Copy Formatted Message" />
                {mailtoHref && (
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email Client</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </form>

        {/* Direct Contact Configuration & Notes */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-[#F8F9FB] dark:bg-[#141820] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#FFF4F2] dark:bg-[#2B1719] text-[#E62117] dark:text-[#FF7770] flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold text-[#20242B] dark:text-[#F3F5F8]">
              Direct Email Contact
            </h2>
            {SITE_CONFIG.contactEmail ? (
              <div className="space-y-2 text-sm text-[#69717C] dark:text-[#9BA3B0]">
                <p>You can reach the site administrator directly via email:</p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-block font-mono text-sm font-semibold text-[#E62117] dark:text-[#FF7770] hover:underline break-all"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
            ) : (
              <div className="space-y-2.5 text-sm text-[#69717C] dark:text-[#9BA3B0] leading-relaxed">
                <p>
                  No direct contact email address is currently configured in this deployment.
                </p>
                <p className="text-xs">
                  Site administrators can configure a direct contact email centrally via the{' '}
                  <code className="font-mono text-[#20242B] dark:text-[#F3F5F8]">
                    VITE_CONTACT_EMAIL
                  </code>{' '}
                  environment setting.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#1A1F29] border border-[#E9EAEE] dark:border-[#242A36] p-6 space-y-3">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#E62117] dark:text-[#FF7770] shrink-0 mt-0.5" />
              <div className="text-xs text-[#69717C] dark:text-[#9BA3B0] leading-relaxed space-y-2">
                <p className="font-semibold text-[#20242B] dark:text-[#F3F5F8]">
                  Please note regarding YouTube accounts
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
