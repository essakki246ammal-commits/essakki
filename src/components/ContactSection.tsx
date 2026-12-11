import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  githubProfileUrl: string;
  onSaveGithubProfileUrl: (url: string) => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection({
  githubProfileUrl,
  onSaveGithubProfileUrl,
}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [githubModalOpen, setGithubModalOpen] = useState(false);
  const [draftGithubProfile, setDraftGithubProfile] = useState(githubProfileUrl);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedPayload({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const handleSaveGithubProfile = (e: FormEvent) => {
    e.preventDefault();
    onSaveGithubProfileUrl(draftGithubProfile.trim());
    setGithubModalOpen(false);
  };

  const mailtoComposeHref = submittedPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        submittedPayload.subject,
      )}&body=${encodeURIComponent(
        `From: ${submittedPayload.name} (${submittedPayload.email})\n\n${submittedPayload.message}`,
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-purple-300">Get In Touch</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Open to web development learning opportunities, collaborative student projects, and
            constructive conversations. Reach out directly or send a message below.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          {/* Left Column: Direct Contact Cards */}
          <div className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-blue-300">Email</p>
                  <p className="mt-1 font-display text-base font-semibold text-white break-all">
                    {PROFILE.email}
                  </p>
                </div>
                <Mail className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-surface rounded-2xl p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-purple-300">Phone</p>
                  <p className="mt-1 font-display text-base font-semibold tabular-nums text-white">
                    {PROFILE.phone}
                  </p>
                </div>
                <Phone className="h-5 w-5 shrink-0 text-purple-300" aria-hidden="true" />
              </div>

              <div className="mt-4">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-purple-400/50 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call {PROFILE.phone}</span>
                </a>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="glass-surface rounded-2xl p-6">
              <p className="text-xs font-medium text-indigo-300">Profiles</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-blue-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>LinkedIn · {PROFILE.linkedinLabel}</span>
                </a>

                {githubProfileUrl ? (
                  <a
                    href={githubProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-purple-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <Github className="h-4 w-4 text-purple-300" aria-hidden="true" />
                    <span>GitHub Profile</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftGithubProfile(githubProfileUrl);
                      setGithubModalOpen(true);
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-200 hover:border-purple-400/50 hover:bg-slate-800/80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                  >
                    <Github className="h-4 w-4 text-purple-300" aria-hidden="true" />
                    <span>GitHub Profile</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="glass-surface rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-white">Send a Message</h3>
            <p className="mt-1.5 text-sm text-slate-300">
              All fields are validated before sending.
            </p>

            {submittedPayload ? (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-6"
              >
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Message Ready for {PROFILE.shortName}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-200">
                      Thank you, <span className="font-medium">{submittedPayload.name}</span>. Your
                      message has been validated. Open your email application below to dispatch it
                      directly to {PROFILE.email}.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={mailtoComposeHref}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white hover:from-blue-500 hover:to-purple-500 whitespace-nowrap shrink-0"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedPayload(null)}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:text-white"
                      >
                        Write Another Message
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Enter your name"
                      className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                        errors.name
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-700/80 focus:border-blue-400'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                        errors.email
                          ? 'border-rose-400 focus:border-rose-400'
                          : 'border-slate-700/80 focus:border-blue-400'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-200">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                    }}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Project collaboration, opportunity, or greeting"
                    className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.subject
                        ? 'border-rose-400 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-blue-400'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-200">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Write your message here..."
                    className={`mt-1.5 w-full rounded-xl border bg-slate-950/70 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.message
                        ? 'border-rose-400 focus:border-rose-400'
                        : 'border-slate-700/80 focus:border-blue-400'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 transition-all duration-200 hover:from-blue-500 hover:to-purple-500 sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>

      {/* GitHub Profile Link Setup Modal */}
      {githubModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="github-profile-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setGithubModalOpen(false)}
        >
          <div
            className="glass-surface w-full max-w-md rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <Github className="h-5 w-5 text-purple-300" aria-hidden="true" />
                <h3
                  id="github-profile-modal-title"
                  className="font-display text-lg font-bold text-white"
                >
                  Link Your GitHub Profile
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setGithubModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm text-slate-300">
              No GitHub username was provided yet. Enter your real GitHub profile URL below (or set{' '}
              <code className="font-mono text-xs text-blue-300">githubUrl</code> in{' '}
              <code className="font-mono text-xs text-blue-300">src/data/portfolio.ts</code>).
            </p>

            <form onSubmit={handleSaveGithubProfile} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="github-profile-input"
                  className="block text-xs font-medium text-slate-300"
                >
                  GitHub Profile URL
                </label>
                <input
                  id="github-profile-input"
                  type="url"
                  required
                  value={draftGithubProfile}
                  onChange={(e) => setDraftGithubProfile(e.target.value)}
                  placeholder="https://github.com/your-username"
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setGithubModalOpen(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white hover:from-blue-500 hover:to-purple-500"
                >
                  Save Profile Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
