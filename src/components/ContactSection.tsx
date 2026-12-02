import {FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Database,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  COMPANY,
  FORM_SERVICE_OPTIONS,
  buildWhatsAppUrl,
} from '../data/solarData';

interface ContactSectionProps {
  preselectedService: string;
  preselectedNote: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const IS_SUPABASE_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export function ContactSection({
  preselectedService,
  preselectedNote,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: FORM_SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');
  const [showSetupInfo, setShowSetupInfo] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        service: preselectedService,
        message: preselectedNote || prev.message,
      }));
    }
  }, [preselectedService, preselectedNote]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.service.trim()) {
      nextErrors.service = 'Please choose a service.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitStatus('idle');
    setSubmitFeedback('');

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (IS_SUPABASE_CONFIGURED && SUPABASE_URL && SUPABASE_ANON_KEY) {
        const cleanUrl = SUPABASE_URL.replace(/\/+$/, '');
        const response = await fetch(`${cleanUrl}/rest/v1/contact_enquiries`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            full_name: values.fullName.trim(),
            phone: values.phone.trim(),
            email: values.email.trim(),
            service_interested_in: values.service,
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }

        setSubmitStatus('success');
        setSubmitFeedback(
          'Thank you! Your inquiry has been saved securely. Our team will reach out shortly, or you can message us directly on WhatsApp.'
        );
      } else {
        setSubmitStatus('success');
        setSubmitFeedback(
          'Your inquiry details are validated and ready! Click the WhatsApp button below to send your message straight to SolarPrince for an immediate response.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setSubmitFeedback(
        'We could not store your inquiry in the database right now. Please send your inquiry directly via WhatsApp or call 0708 122 1489.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const compiledWhatsAppMessage = values.fullName
    ? `Hello SolarPrince, my name is ${values.fullName.trim()}. I'm interested in ${values.service}. Phone: ${values.phone.trim()}. ${values.message.trim()}`
    : COMPANY.defaultWhatsAppMessage;

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact & WhatsApp CTA */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
              Contact Us
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Let&apos;s Power Your Future.
            </h2>
            <p className="mt-4 text-base text-[#0B1F3A]/75 leading-relaxed">
              Ready to enjoy reliable and affordable energy? Get in touch with SolarPrince today.
            </p>

            {/* Direct Phone & WhatsApp Cards */}
            <div className="mt-8 space-y-4">
              <div className="p-5 rounded-2xl bg-[#FCFBF8] border border-[#0B1F3A]/10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0B1F3A] text-[#D9AF52] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#0B1F3A]/60">Phone Number</p>
                  <a
                    href={COMPANY.phoneHref}
                    className="font-display text-lg font-bold text-[#0B1F3A] hover:text-[#14532D] transition-colors tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#FCFBF8] border border-[#0B1F3A]/10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#14532D] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#0B1F3A]/60">WhatsApp Direct</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-lg font-bold text-[#14532D] hover:text-[#0E3B20] transition-colors tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Prominent WhatsApp CTA */}
            <div className="mt-7 p-6 rounded-2xl bg-[#0B1F3A] text-white">
              <p className="font-display text-base font-semibold text-white">
                Prefer an instant conversation?
              </p>
              <p className="mt-1.5 text-sm text-white/75 leading-relaxed">
                Message SolarPrince directly on WhatsApp for solar consultations, electrical
                installations, generator services, or equipment quotes.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-[#166534] hover:bg-[#14532D] border border-white/15 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9AF52]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Message SolarPrince on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-9 rounded-2xl bg-[#FCFBF8] border border-[#0B1F3A]/10">
              <h3 className="font-display text-xl font-bold text-[#0B1F3A]">
                Send Us an Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#0B1F3A]/70">
                Tell us about your home, office, or business power needs and we will follow up
                promptly.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({...values, fullName: e.target.value});
                        if (errors.fullName) setErrors({...errors, fullName: undefined});
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 text-sm bg-white rounded-lg border text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 ${
                        errors.fullName ? 'border-red-600' : 'border-[#0B1F3A]/20 focus:border-[#14532D]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => {
                        setValues({...values, phone: e.target.value});
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="e.g. 0708 122 1489"
                      className={`w-full px-4 py-3 text-sm bg-white rounded-lg border text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 ${
                        errors.phone ? 'border-red-600' : 'border-[#0B1F3A]/20 focus:border-[#14532D]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({...values, email: e.target.value});
                        if (errors.email) setErrors({...errors, email: undefined});
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 text-sm bg-white rounded-lg border text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 ${
                        errors.email ? 'border-red-600' : 'border-[#0B1F3A]/20 focus:border-[#14532D]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => {
                        setValues({...values, service: e.target.value});
                        if (errors.service) setErrors({...errors, service: undefined});
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className={`w-full px-4 py-3 text-sm bg-white rounded-lg border text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 ${
                        errors.service ? 'border-red-600' : 'border-[#0B1F3A]/20 focus:border-[#14532D]'
                      }`}
                    >
                      {FORM_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#0B1F3A] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues({...values, message: e.target.value});
                      if (errors.message) setErrors({...errors, message: undefined});
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share your power goals, property type, or equipment inquiry..."
                    className={`w-full px-4 py-3 text-sm bg-white rounded-lg border text-[#0B1F3A] placeholder:text-[#0B1F3A]/40 focus:outline-none focus:ring-2 focus:ring-[#14532D]/30 ${
                      errors.message ? 'border-red-600' : 'border-[#0B1F3A]/20 focus:border-[#14532D]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700 flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Form Feedback Banner */}
                {submitStatus === 'success' && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-[#14532D]/10 border border-[#14532D]/25 text-[#0B1F3A]"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-sm">
                        <p className="font-semibold text-[#14532D]">Inquiry Ready</p>
                        <p className="mt-1 text-[#0B1F3A]/85 leading-relaxed">{submitFeedback}</p>
                        <a
                          href={buildWhatsAppUrl(compiledWhatsAppMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Send Inquiry via WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm flex items-start gap-3"
                  >
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>{submitFeedback}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#112C50] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Inquiry'}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(compiledWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14532D] border border-[#14532D]/30 hover:bg-[#14532D]/5 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Or Send on WhatsApp</span>
                  </a>
                </div>
              </form>

              {/* Transparent Supabase Storage Activation Guide when credentials are absent */}
              {!IS_SUPABASE_CONFIGURED && (
                <div className="mt-7 pt-5 border-t border-[#0B1F3A]/10">
                  <button
                    type="button"
                    onClick={() => setShowSetupInfo((prev) => !prev)}
                    aria-expanded={showSetupInfo}
                    className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1F3A]/65 hover:text-[#0B1F3A] transition-colors"
                  >
                    <Database className="w-3.5 h-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>Database storage configuration (Supabase)</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showSetupInfo ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {showSetupInfo && (
                    <div className="mt-3 p-4 rounded-xl bg-white border border-[#0B1F3A]/10 text-xs text-[#0B1F3A]/80 space-y-2 leading-relaxed">
                      <p>
                        Supabase credentials are not currently configured in this environment, so
                        form submissions are validated on the frontend and handed off directly to
                        WhatsApp.
                      </p>
                      <p>
                        To activate persistent database storage, add{' '}
                        <code className="font-mono bg-[#F7F4EC] px-1.5 py-0.5 rounded">
                          VITE_SUPABASE_URL
                        </code>{' '}
                        and{' '}
                        <code className="font-mono bg-[#F7F4EC] px-1.5 py-0.5 rounded">
                          VITE_SUPABASE_ANON_KEY
                        </code>{' '}
                        to your environment variables and create a{' '}
                        <code className="font-mono bg-[#F7F4EC] px-1.5 py-0.5 rounded">
                          contact_enquiries
                        </code>{' '}
                        table with columns{' '}
                        <code className="font-mono bg-[#F7F4EC] px-1.5 py-0.5 rounded">
                          full_name, phone, email, service_interested_in, message
                        </code>{' '}
                        and an insert-only RLS policy for anonymous enquiries.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
