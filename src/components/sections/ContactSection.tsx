import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { CONTACT_CONTENT, PROFILE } from "../../data/portfolio";
import {
  submitContactForm,
  type ContactFormPayload,
} from "../../services/contactService";
import { GlassCard } from "../ui/GlassCard";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";

type FormErrors = Partial<Record<keyof ContactFormPayload, string>>;

type SubmissionState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent" }
  | { kind: "unconfigured"; mailtoUrl: string }
  | { kind: "error"; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(
  name: keyof ContactFormPayload,
  value: string
): string | undefined {
  const trimmed = value.trim();
  switch (name) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return undefined;
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!EMAIL_REGEX.test(trimmed))
        return "Please enter a valid email address.";
      return undefined;
    case "subject":
      if (!trimmed) return "Please enter a subject.";
      if (trimmed.length < 3) return "Subject must be at least 3 characters.";
      return undefined;
    case "message":
      if (!trimmed) return "Please enter your message.";
      if (trimmed.length < 10)
        return "Message must be at least 10 characters.";
      return undefined;
  }
}

function validateForm(values: ContactFormPayload): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as (keyof ContactFormPayload)[]).forEach((key) => {
    const err = validateField(key, values[key]);
    if (err) errors[key] = err;
  });
  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<ContactFormPayload>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof ContactFormPayload, boolean>>
  >({});
  const [focusedField, setFocusedField] = useState<
    keyof ContactFormPayload | null
  >(null);
  const [submission, setSubmission] = useState<SubmissionState>({ kind: "idle" });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name as keyof ContactFormPayload;
    const value = e.target.value;

    setForm((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }

    if (submission.kind !== "idle") {
      setSubmission({ kind: "idle" });
    }
  };

  const handleBlur = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name as keyof ContactFormPayload;
    setFocusedField((prev) => (prev === name ? null : prev));
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, form[name]);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm(form);
    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmission({ kind: "submitting" });
    const result = await submitContactForm(
      {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      },
      CONTACT_CONTENT.emailDisplay
    );

    if (result.status === "sent") {
      setSubmission({ kind: "sent" });
      setForm({ name: "", email: "", subject: "", message: "" });
      setTouched({});
      setErrors({});
    } else if (result.status === "unconfigured") {
      setSubmission({ kind: "unconfigured", mailtoUrl: result.mailtoUrl });
    } else {
      setSubmission({ kind: "error", message: result.error });
    }
  };

  const inputClass = (field: keyof ContactFormPayload) => {
    const hasError = Boolean(touched[field] && errors[field]);
    return `w-full rounded-xl border bg-maroon-950/80 px-4 py-3 text-sm text-white placeholder-rose-300/40 transition-all duration-200 focus:outline-none ${
      hasError
        ? "border-rose-400 ring-1 ring-rose-400/70"
        : "border-neon-pink/30 focus:border-neon-pink focus:bg-maroon-900/75 focus:shadow-neon-sm focus:ring-1 focus:ring-neon-pink/80"
    }`;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-6 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side: Heading, Message, Email & Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="pt-2"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neon-rose">
              CONTACT
            </span>
            <h2
              id="contact-heading"
              className="mt-2 bg-gradient-to-r from-white via-rose-100 to-neon-rose bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl"
            >
              {CONTACT_CONTENT.heading}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-rose-200/80 sm:text-base">
              {CONTACT_CONTENT.message}
            </p>

            {/* Contact Links */}
            <div className="mt-8 space-y-3.5 text-sm text-rose-100">
              <a
                href={`mailto:${CONTACT_CONTENT.emailDisplay}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-neon-pink/25 bg-maroon-900/55 px-4 py-3 transition duration-200 hover:border-neon-pink/60 hover:bg-maroon-900/85 hover:shadow-neon-sm"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neon-pink/35 bg-maroon-800 text-neon-pink transition group-hover:scale-105">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300/70">
                    Email
                  </p>
                  <p className="truncate font-medium text-white">
                    {CONTACT_CONTENT.emailDisplay}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-neon-pink/25 bg-maroon-900/55 px-4 py-3 transition duration-200 hover:border-neon-pink/60 hover:bg-maroon-900/85 hover:shadow-neon-sm"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neon-pink/35 bg-maroon-800 text-neon-pink transition group-hover:scale-105">
                    <LinkedInIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300/70">
                      LinkedIn
                    </p>
                    <p className="font-medium text-white">
                      linkedin.com/in/syed-munshir
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 text-rose-300/60 transition group-hover:text-neon-pink"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-neon-pink/25 bg-maroon-900/55 px-4 py-3 transition duration-200 hover:border-neon-pink/60 hover:bg-maroon-900/85 hover:shadow-neon-sm"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neon-pink/35 bg-maroon-800 text-neon-pink transition group-hover:scale-105">
                    <GitHubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-rose-300/70">
                      GitHub
                    </p>
                    <p className="font-medium text-white">
                      github.com/Munsheer333
                    </p>
                  </div>
                </div>
                <ExternalLink
                  className="h-4 w-4 text-rose-300/60 transition group-hover:text-neon-pink"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-3 px-1 pt-1 font-mono text-xs text-rose-200/70">
                <MapPin className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                <span>Based in {PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Glowing Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <GlassCard hoverLift={false} className="relative overflow-hidden p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-neon-pink/15 blur-3xl"
              />

              <form onSubmit={handleSubmit} noValidate className="relative space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <motion.div
                    animate={{ scale: focusedField === "name" ? 1.01 : 1 }}
                    transition={{ duration: 0.18 }}
                  >
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-rose-200/85"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={
                        touched.name && errors.name
                          ? "contact-name-error"
                          : undefined
                      }
                      placeholder="Your Name"
                      className={inputClass("name")}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-300"
                      >
                        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </motion.div>

                  <motion.div
                    animate={{ scale: focusedField === "email" ? 1.01 : 1 }}
                    transition={{ duration: 0.18 }}
                  >
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-rose-200/85"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={
                        touched.email && errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                      placeholder="you@example.com"
                      className={inputClass("email")}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-300"
                      >
                        <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  animate={{ scale: focusedField === "subject" ? 1.01 : 1 }}
                  transition={{ duration: 0.18 }}
                >
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-rose-200/85"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("subject")}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.subject && errors.subject)}
                    aria-describedby={
                      touched.subject && errors.subject
                        ? "contact-subject-error"
                        : undefined
                    }
                    placeholder="Backend Role / Project Inquiry"
                    className={inputClass("subject")}
                  />
                  {touched.subject && errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-300"
                    >
                      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </motion.div>

                <motion.div
                  animate={{ scale: focusedField === "message" ? 1.01 : 1 }}
                  transition={{ duration: 0.18 }}
                >
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-rose-200/85"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={
                      touched.message && errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                    placeholder="Share details about your role, project, or collaboration..."
                    className={`${inputClass("message")} resize-none`}
                  />
                  {touched.message && errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-rose-300"
                    >
                      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </motion.div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submission.kind === "submitting"}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-pink to-neon-red px-6 py-3 text-sm font-semibold text-white shadow-neon-sm transition duration-200 hover:scale-[1.02] hover:shadow-neon-md disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    {submission.kind === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>

                {/* Honest Submission Feedback States (never fakes success) */}
                {submission.kind === "sent" && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Message delivered successfully. Thank you for reaching out!</span>
                  </div>
                )}

                {submission.kind === "unconfigured" && (
                  <div
                    role="status"
                    className="space-y-2.5 rounded-xl border border-neon-pink/35 bg-maroon-900/80 px-4 py-3.5 text-xs text-rose-100"
                  >
                    <div className="flex items-start gap-2">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-neon-rose"
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed text-rose-200/90">
                        Form validated and ready — no backend endpoint (
                        <code className="font-mono text-white">VITE_CONTACT_ENDPOINT</code>
                        ) is connected yet, so nothing was submitted automatically.
                      </p>
                    </div>
                    <a
                      href={submission.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-full border border-neon-pink/40 bg-maroon-800/90 px-4 py-1.5 font-mono text-[11px] font-semibold text-white transition hover:border-neon-pink hover:shadow-neon-sm"
                    >
                      <Mail className="h-3.5 w-3.5 text-neon-pink" aria-hidden="true" />
                      Send via Email App Instead
                    </a>
                  </div>
                )}

                {submission.kind === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 font-mono text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{submission.message}</span>
                  </div>
                )}
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
