import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { gsap } from '../utils/gsapSetup';
import type { SiteLanguage } from '../utils/i18n';
import {
  SECTIONS_COPY,
  SOCIAL_LINKS,
  validateContactValues,
  type ContactFieldErrors,
  type ContactFormValues,
} from '../utils/portfolioSectionsData';

interface CyberContactSectionProps {
  lang: SiteLanguage;
}

const INITIAL_VALUES: ContactFormValues = {
  Name: '',
  Company: '',
  'E-mail': '',
  Phone: '',
  Message: '',
};

interface SuccessPayload {
  senderName: string;
  senderEmail: string;
  refCode: string;
}

interface ErrorBannerState {
  title: string;
  description: string;
  allowRetry: boolean;
}

/**
 * Redesigned Contact section (#contact) preserving the live `/mail.php` Express handler,
 * Persian/Arabic phone normalization, reference code receipt, clipboard copy, and retry flow.
 */
export const CyberContactSection: React.FC<CyberContactSectionProps> = ({ lang }) => {
  const isFa = lang === 'fa';
  const copy = SECTIONS_COPY[lang].contact;
  const sectionRef = useRef<HTMLElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [errorBanner, setErrorBanner] = useState<ErrorBannerState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState<SuccessPayload | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cyber-contact-panel',
        { y: 20, opacity: 0.72 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleFieldChange = (field: keyof ContactFormValues, nextVal: string) => {
    const nextValues = { ...values, [field]: nextVal };
    setValues(nextValues);

    if (field !== 'Company' && fieldErrors[field]) {
      const updatedErrors = validateContactValues(nextValues, lang);
      if (!updatedErrors[field]) {
        const rest = { ...fieldErrors };
        delete rest[field];
        setFieldErrors(rest);
        if (Object.keys(rest).length === 0) {
          setErrorBanner(null);
        }
      }
    }
  };

  const submitForm = async () => {
    if (isSubmitting) return;

    const validationErrors = validateContactValues(values, lang);
    const errorKeys = Object.keys(validationErrors) as Array<keyof ContactFieldErrors>;

    if (errorKeys.length > 0) {
      setFieldErrors(validationErrors);
      setErrorBanner({
        title: copy.errFormTitle,
        description:
          errorKeys.length === 1
            ? validationErrors[errorKeys[0]] || copy.errFormTitle
            : copy.errMulti(errorKeys.length),
        allowRetry: false,
      });
      return;
    }

    setFieldErrors({});
    setErrorBanner(null);
    setIsSubmitting(true);

    try {
      const body = new URLSearchParams({
        project_name: 'Arian Javan Portfolio',
        admin_email: 'arianjswan@gmail.com',
        form_subject: 'Portfolio Contact Message',
        ...values,
      });

      const response = await fetch('/mail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          Accept: 'application/json',
        },
        body: body.toString(),
      });

      let data: {
        ok?: boolean;
        refCode?: string;
        senderName?: string;
        senderEmail?: string;
        message?: string;
        fieldErrors?: ContactFieldErrors;
      } | null = null;

      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        if (response.status === 400 && data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          setErrorBanner({
            title: copy.errFormTitle,
            description: data.message || copy.errFormTitle,
            allowRetry: false,
          });
          return;
        }
        setErrorBanner({
          title: copy.errServerTitle,
          description: data?.message || copy.errServerFallback,
          allowRetry: true,
        });
        return;
      }

      setSuccess({
        senderName: data?.senderName || values.Name.trim(),
        senderEmail: data?.senderEmail || values['E-mail'].trim(),
        refCode: data?.refCode || 'MRJ-1000',
      });
    } catch {
      setErrorBanner({
        title: copy.errNetworkTitle,
        description: copy.errNetworkDesc,
        allowRetry: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitForm();
  };

  const handleCopyRef = async () => {
    if (!success?.refCode) return;
    let didCopy = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(success.refCode);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      const temp = document.createElement('input');
      temp.value = success.refCode;
      document.body.appendChild(temp);
      temp.select();
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(temp);
    }

    if (didCopy) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setErrorBanner(null);
    setSuccess(null);
    setCopied(false);
    window.setTimeout(() => nameInputRef.current?.focus(), 100);
  };

  const inputBaseClass =
    'w-full rounded-xl border bg-[#05070D]/90 px-4 py-3.5 text-[14.5px] text-white placeholder:text-white/38 transition-colors duration-200 focus:border-[#00A3FF] focus:outline-none focus:ring-2 focus:ring-[#00A3FF]/25';

  return (
    <section
      ref={sectionRef}
      id="contact"
      dir={isFa ? 'rtl' : 'ltr'}
      aria-label={copy.eyebrow}
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#030305] px-5 pb-28 pt-24 text-white sm:px-8 sm:pt-28 md:pb-24 lg:px-12 lg:pb-28 lg:pt-32"
    >
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 z-[1] opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 z-[2] h-[340px] w-[340px] rounded-full opacity-25 blur-[135px]"
        style={{
          background: 'radial-gradient(circle, rgba(0, 163, 255, 0.72) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 z-[2] h-[340px] w-[340px] rounded-full opacity-22 blur-[135px]"
        style={{
          background: 'radial-gradient(circle, rgba(255, 42, 75, 0.68) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1620px]">
        {/* Section Heading */}
        <div className={`max-w-2xl ${isFa ? 'text-right' : 'text-left'}`}>
          <p
            className="text-[12px] font-medium tracking-[0.14em] text-[#00E5FF]"
            style={{
              fontFamily: isFa ? 'var(--font-sans-cyber)' : 'var(--font-mono-cyber)',
            }}
          >
            {copy.eyebrow}
          </p>
          <h2
            data-testid="contact-heading"
            className="mt-2.5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px]"
            style={{
              fontFamily: 'var(--font-display)',
              textWrap: 'balance',
            }}
          >
            {copy.titlePrefix}
            <span className="bg-gradient-to-r from-[#00A3FF] to-[#FF2A4B] bg-clip-text text-transparent">
              {copy.titleHighlight}
            </span>
          </h2>
          <p
            className="mt-3 text-[15px] leading-relaxed text-white/68 sm:text-[16px]"
            style={{ fontFamily: 'var(--font-sans-cyber)' }}
          >
            {copy.subtitle}
          </p>
        </div>

        {/* Balanced Split: Direct Channels + Obsidian Contact Form */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Direct Contact Details Column */}
          <aside className="cyber-contact-panel flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#080B12]/85 p-6 sm:p-8 lg:col-span-5 lg:self-start">
            <div>
              <h3
                className="text-[20px] font-bold text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {copy.infoHeading}
              </h3>

              <dl className="mt-7 flex flex-col divide-y divide-white/[0.08]">
                <div className="flex items-start gap-3.5 py-4 first:pt-0">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00E5FF]" strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-white/50">{copy.phoneLabel}</dt>
                    <dd className="mt-0.5">
                      <a
                        href="tel:+989038227059"
                        dir="ltr"
                        className="text-[15.5px] font-medium text-white tabular-nums transition-colors hover:text-[#00E5FF]"
                        style={{ fontFamily: 'var(--font-mono-cyber)' }}
                      >
                        +98 903 822 7059
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4">
                  <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#FF6B81]" strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-white/50">{copy.emailLabel}</dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:arianjswan@gmail.com"
                        dir="ltr"
                        className="text-[15.5px] font-medium text-white transition-colors hover:text-[#00E5FF]"
                        style={{ fontFamily: 'var(--font-mono-cyber)' }}
                      >
                        arianjswan@gmail.com
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-4 last:pb-0">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#00A3FF]" strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <dt className="text-[12px] text-white/50">{copy.locationLabel}</dt>
                    <dd
                      className="mt-0.5 text-[15.5px] font-medium text-white"
                      style={{ fontFamily: 'var(--font-sans-cyber)' }}
                    >
                      {copy.locationValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="mb-3.5 text-[12px] font-medium text-white/50">
                {copy.socialsLabel}
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-white/76 transition-colors hover:text-[#00E5FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
                    style={{ fontFamily: 'var(--font-sans-cyber)' }}
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" strokeWidth={2} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </aside>

          {/* Interactive Contact Form Panel */}
          <div className="cyber-contact-panel rounded-2xl border border-white/[0.09] bg-[#080B12]/90 p-6 sm:p-8 lg:col-span-7">
            {success ? (
              <div
                data-testid="cyber-contact-success"
                role="status"
                aria-live="polite"
                className="flex min-h-[340px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3
                  className="mt-5 text-[22px] font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {success.senderName
                    ? copy.replyNamed(success.senderName)
                    : copy.replyDefault}
                </h3>
                <p
                  className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-white/68"
                  style={{ fontFamily: 'var(--font-sans-cyber)' }}
                >
                  {copy.replyDesc}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[13.5px] text-white/75">
                  <span>{copy.refLabel}:</span>
                  <strong
                    dir="ltr"
                    data-testid="cyber-contact-ref"
                    className="font-semibold text-[#00E5FF] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono-cyber)' }}
                  >
                    {success.refCode}
                  </strong>
                  <span aria-hidden="true">·</span>
                  <span dir="ltr" style={{ fontFamily: 'var(--font-mono-cyber)' }}>
                    {success.senderEmail}
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    data-testid="cyber-contact-copy"
                    onClick={() => void handleCopyRef()}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.06] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{copied ? copy.copied : copy.copyRef}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="cyber-contact-reset"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-full border border-[#00A3FF]/45 bg-[#00A3FF]/18 px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#00A3FF]/28 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.sendAnother}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                data-testid="cyber-contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {errorBanner && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    data-testid="cyber-contact-error"
                    className="flex items-start justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/12 p-4 text-rose-100"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
                      <div>
                        <p className="text-[14px] font-semibold">{errorBanner.title}</p>
                        <p className="mt-0.5 text-[13px] text-rose-100/85">
                          {errorBanner.description}
                        </p>
                        {errorBanner.allowRetry && (
                          <button
                            type="button"
                            onClick={() => void submitForm()}
                            className="mt-2.5 text-[12.5px] font-semibold text-white underline underline-offset-4 hover:text-[#00E5FF]"
                          >
                            {copy.retry}
                          </button>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setErrorBanner(null)}
                      aria-label={copy.closeAria}
                      className="rounded-md p-1 text-rose-200 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cyber-contact-name"
                      className="mb-2 block text-[13px] font-medium text-white/80"
                    >
                      {copy.labels.Name}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="cyber-contact-name"
                      name="Name"
                      type="text"
                      value={values.Name}
                      onChange={(e) => handleFieldChange('Name', e.target.value)}
                      placeholder={copy.placeholders.Name}
                      aria-invalid={Boolean(fieldErrors.Name)}
                      aria-describedby={fieldErrors.Name ? 'cyber-err-name' : undefined}
                      className={`${inputBaseClass} ${
                        fieldErrors.Name ? 'border-rose-500/80' : 'border-white/[0.12]'
                      }`}
                    />
                    {fieldErrors.Name && (
                      <p id="cyber-err-name" role="alert" className="mt-1.5 text-[12.5px] text-rose-300">
                        {fieldErrors.Name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cyber-contact-company"
                      className="mb-2 block text-[13px] font-medium text-white/80"
                    >
                      {copy.labels.Company}
                    </label>
                    <input
                      id="cyber-contact-company"
                      name="Company"
                      type="text"
                      value={values.Company}
                      onChange={(e) => handleFieldChange('Company', e.target.value)}
                      placeholder={copy.placeholders.Company}
                      className={`${inputBaseClass} border-white/[0.12]`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cyber-contact-email"
                      className="mb-2 block text-[13px] font-medium text-white/80"
                    >
                      {copy.labels['E-mail']}
                    </label>
                    <input
                      id="cyber-contact-email"
                      name="E-mail"
                      type="email"
                      dir="ltr"
                      value={values['E-mail']}
                      onChange={(e) => handleFieldChange('E-mail', e.target.value)}
                      placeholder={copy.placeholders['E-mail']}
                      aria-invalid={Boolean(fieldErrors['E-mail'])}
                      aria-describedby={fieldErrors['E-mail'] ? 'cyber-err-email' : undefined}
                      className={`${inputBaseClass} ${
                        isFa ? 'text-right' : 'text-left'
                      } ${fieldErrors['E-mail'] ? 'border-rose-500/80' : 'border-white/[0.12]'}`}
                    />
                    {fieldErrors['E-mail'] && (
                      <p id="cyber-err-email" role="alert" className="mt-1.5 text-[12.5px] text-rose-300">
                        {fieldErrors['E-mail']}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cyber-contact-phone"
                      className="mb-2 block text-[13px] font-medium text-white/80"
                    >
                      {copy.labels.Phone}
                    </label>
                    <input
                      id="cyber-contact-phone"
                      name="Phone"
                      type="tel"
                      dir="ltr"
                      value={values.Phone}
                      onChange={(e) => handleFieldChange('Phone', e.target.value)}
                      placeholder={copy.placeholders.Phone}
                      aria-invalid={Boolean(fieldErrors.Phone)}
                      aria-describedby={fieldErrors.Phone ? 'cyber-err-phone' : undefined}
                      className={`${inputBaseClass} ${
                        isFa ? 'text-right' : 'text-left'
                      } ${fieldErrors.Phone ? 'border-rose-500/80' : 'border-white/[0.12]'}`}
                    />
                    {fieldErrors.Phone && (
                      <p id="cyber-err-phone" role="alert" className="mt-1.5 text-[12.5px] text-rose-300">
                        {fieldErrors.Phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cyber-contact-message"
                    className="mb-2 block text-[13px] font-medium text-white/80"
                  >
                    {copy.labels.Message}
                  </label>
                  <textarea
                    id="cyber-contact-message"
                    name="Message"
                    rows={4}
                    value={values.Message}
                    onChange={(e) => handleFieldChange('Message', e.target.value)}
                    placeholder={copy.placeholders.Message}
                    aria-invalid={Boolean(fieldErrors.Message)}
                    aria-describedby={fieldErrors.Message ? 'cyber-err-message' : undefined}
                    className={`${inputBaseClass} resize-y ${
                      fieldErrors.Message ? 'border-rose-500/80' : 'border-white/[0.12]'
                    }`}
                  />
                  {fieldErrors.Message && (
                    <p id="cyber-err-message" role="alert" className="mt-1.5 text-[12.5px] text-rose-300">
                      {fieldErrors.Message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    data-testid="cyber-contact-submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    style={{
                      background:
                        'linear-gradient(135deg, #0077FF 0%, #00A3FF 48%, #E60023 100%)',
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[14px] font-semibold text-white shadow-[0_14px_34px_-12px_rgba(0,163,255,0.5)] transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF]"
                  >
                    {isSubmitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{isSubmitting ? copy.sending : copy.submit}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
