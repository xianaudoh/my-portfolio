import { useEffect, useState } from 'react';
import { Check, Mail, X } from 'lucide-react';
import { BUDGET_OPTIONS, INQUIRY_SCOPES, PROFILE } from '../data/portfolio';

interface InquiryModalProps {
  isOpen: boolean;
  preselectedTopic: string;
  onClose: () => void;
  onNotify: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  scope: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function InquiryModal({
  isOpen,
  preselectedTopic,
  onClose,
  onNotify,
}: InquiryModalProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    scope: preselectedTopic || INQUIRY_SCOPES[0],
    budget: BUDGET_OPTIONS[1],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setValues((prev) => ({
        ...prev,
        scope:
          preselectedTopic && INQUIRY_SCOPES.includes(preselectedTopic)
            ? preselectedTopic
            : prev.scope || INQUIRY_SCOPES[0],
      }));
      setErrors({});
      setSubmitted(false);
    }
  }, [isOpen, preselectedTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 12) {
      next.message = 'Share a short sentence or two about what you’d like to build.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    onNotify('Project brief ready — thank you for reaching out.');
  };

  const handleReset = () => {
    setValues({
      name: '',
      email: '',
      scope: preselectedTopic || INQUIRY_SCOPES[0],
      budget: BUDGET_OPTIONS[1],
      message: '',
    });
    setErrors({});
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${values.scope} — ${values.name}`
  )}&body=${encodeURIComponent(
    `Hi Christy,\n\nName: ${values.name}\nEmail: ${values.email}\nProject Type: ${values.scope}\nEstimated Budget: ${values.budget}\n\nProject Brief:\n${values.message}\n`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b2f1e]/60 p-4 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="gloss-modal relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="gloss-bar flex items-start justify-between gap-4 border-b border-[#808278]/20 px-6 py-5 sm:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#d93d00]">
              Start a Project
            </p>
            <h2
              id="inquiry-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#2b2f1e] sm:text-3xl"
            >
              Tell me what you’re <span className="italic text-[#ff4800]">building.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/90 bg-white/80 text-[#2b2f1e] shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_12px_-4px_rgba(43,47,30,0.2)] transition-colors hover:border-[#ff4800] hover:text-[#ff4800] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ff4800] text-white">
                <Check className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-medium text-[#2b2f1e]">
                Brief received, {values.name.split(' ')[0]}.
              </h3>
              <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-[#1c1e18]">
                Your inquiry for <span className="font-medium text-[#2b2f1e]">{values.scope}</span> ({values.budget})
                is ready. You can also send it straight from your email app to reach Christy directly.
              </p>

              <div className="gloss-tile mt-6 rounded-xl p-4 text-left text-xs leading-relaxed text-[#2b2f1e]/90">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#d93d00]">
                  Summary
                </p>
                <p className="mt-2 whitespace-pre-wrap">{values.message}</p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={mailtoHref}
                  className="gloss-btn-accent inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white"
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>Open in Email App</span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#2b2f1e]/30 px-6 text-sm font-medium text-[#2b2f1e] transition-colors hover:border-[#2b2f1e] hover:bg-[#2b2f1e] hover:text-[#e9eae8] cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-[#2b2f1e]"
                  >
                    Your name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    placeholder="Alex Mercer"
                    className={`gloss-input mt-1.5 h-11 w-full rounded-lg border px-3.5 text-sm text-[#2b2f1e] placeholder:text-[#4a4d44] transition-colors focus:border-[#ff4800] focus:outline-none ${
                      errors.name ? 'border-[#d93d00]' : 'border-white/85'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#c93400]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-[#2b2f1e]"
                  >
                    Email address
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className={`gloss-input mt-1.5 h-11 w-full rounded-lg border px-3.5 text-sm text-[#2b2f1e] placeholder:text-[#4a4d44] transition-colors focus:border-[#ff4800] focus:outline-none ${
                      errors.email ? 'border-[#d93d00]' : 'border-white/85'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#c93400]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-scope"
                    className="block text-xs font-medium text-[#2b2f1e]"
                  >
                    Project type
                  </label>
                  <select
                    id="inquiry-scope"
                    value={values.scope}
                    onChange={(e) => setValues((v) => ({ ...v, scope: e.target.value }))}
                    className="gloss-input mt-1.5 h-11 w-full rounded-lg border border-white/85 px-3 text-sm text-[#2b2f1e] transition-colors focus:border-[#ff4800] focus:outline-none"
                  >
                    {INQUIRY_SCOPES.map((option) => (
                      <option key={option} value={option} className="bg-[#f4f5f3] text-[#2b2f1e]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-budget"
                    className="block text-xs font-medium text-[#2b2f1e]"
                  >
                    Estimated budget
                  </label>
                  <select
                    id="inquiry-budget"
                    value={values.budget}
                    onChange={(e) => setValues((v) => ({ ...v, budget: e.target.value }))}
                    className="gloss-input mt-1.5 h-11 w-full rounded-lg border border-white/85 px-3 text-sm text-[#2b2f1e] transition-colors focus:border-[#ff4800] focus:outline-none"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#f4f5f3] text-[#2b2f1e]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium text-[#2b2f1e]"
                >
                  Project brief
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                  }}
                  placeholder="Share your goals, key features, or ideal launch timeline..."
                  className={`gloss-input mt-1.5 w-full resize-none rounded-lg border px-3.5 py-3 text-sm text-[#2b2f1e] placeholder:text-[#4a4d44] transition-colors focus:border-[#ff4800] focus:outline-none ${
                    errors.message ? 'border-[#d93d00]' : 'border-white/85'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#c93400]">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#1c1e18]">
                  Replies typically within 24 hours.
                </p>
                <button
                  type="submit"
                  className="gloss-btn-accent inline-flex h-11 items-center justify-center rounded-full px-7 text-sm font-semibold text-white cursor-pointer"
                >
                  <span className="relative z-10">Prepare Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
