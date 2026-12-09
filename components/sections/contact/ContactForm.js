"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { contactData } from "@/lib/data";

const MAX_MSG = 1500;
const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  budget: "",
  timeline: "",
  message: "",
  website: "", // honeypot: must stay empty
};

function Field({ label, error, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const params = useSearchParams();
  const preset = params.get("service");

  const [values, setValues] = useState(initial);
  const [selected, setSelected] = useState(() =>
    preset && contactData.services.includes(preset) ? [preset] : []
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const inputCls = (hasError) =>
    `w-full px-4 py-3 rounded-lg border bg-white text-base sm:text-sm transition focus:outline-none focus:ring-2 ${
      hasError
        ? "border-rose-400 focus:ring-rose-300"
        : "border-slate-300 focus:ring-[var(--brand)] focus:border-transparent"
    }`;

  function onChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  }

  function toggleService(s) {
    setSelected((cur) =>
      cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]
    );
  }

  function validate() {
    const er = {};
    if (values.name.trim().length < 2) er.name = "Please enter your name.";
    if (!emailRx.test(values.email.trim())) er.email = "Enter a valid email address.";
    if (values.phone && values.phone.replace(/[^\d]/g, "").length < 7)
      er.phone = "Enter a valid phone number or leave it empty.";
    if (values.message.trim().length < 10)
      er.message = "Please describe your project in at least 10 characters.";
    return er;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, services: selected }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  function reset() {
    setValues(initial);
    setSelected([]);
    setErrors({});
    setStatus("idle");
  }

  /* ---------- Success screen ---------- */
  if (status === "success") {
    return (
      <div className="animate-fade-up p-10 rounded-2xl border border-emerald-200 bg-emerald-50 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500 text-white text-3xl flex items-center justify-center">
          ✓
        </div>
        <h3 className="mt-5 text-2xl font-bold text-slate-900">Message sent!</h3>
        <p className="mt-2 text-slate-600">
          Thank you for reaching out. We will reply within 24 hours at the email
          you provided.
        </p>
        <button
          onClick={reset}
          className="mt-6 px-5 py-2.5 rounded-lg border border-emerald-600 text-emerald-700 text-sm font-semibold hover:bg-emerald-600 hover:text-white transition"
        >
          Send another message
        </button>
      </div>
    );
  }

  /* ---------- Form ---------- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-5 sm:p-6 md:p-8 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-indigo-50 space-y-5 sm:space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold">Tell us about your project</h2>
        <p className="mt-1 text-sm text-slate-500">
          Fields marked <span className="text-rose-500">*</span> are required.
        </p>
      </div>

      {/* Honeypot: hidden from humans, bots fill it */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            value={values.website}
            onChange={onChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name}>
          <input
            name="name"
            value={values.name}
            onChange={onChange}
            placeholder="Your name"
            autoComplete="name"
            className={inputCls(errors.name)}
          />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            placeholder="you@company.com"
            autoComplete="email"
            className={inputCls(errors.email)}
          />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input
            name="phone"
            value={values.phone}
            onChange={onChange}
            placeholder="+91 ..."
            autoComplete="tel"
            className={inputCls(errors.phone)}
          />
        </Field>
        <Field label="Company">
          <input
            name="company"
            value={values.company}
            onChange={onChange}
            placeholder="Company or organisation"
            autoComplete="organization"
            className={inputCls(false)}
          />
        </Field>
      </div>

      {/* Service chips */}
      <div>
        <p className="block text-sm font-medium text-slate-700 mb-2">
          What do you need? <span className="text-slate-400 font-normal">(select all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {contactData.services.map((s) => {
            const on = selected.includes(s);
            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleService(s)}
                aria-pressed={on}
                className={`px-3 py-1.5 sm:px-3.5 rounded-full text-xs sm:text-sm border transition ${
                  on
                    ? "bg-[var(--brand)] border-[var(--brand)] text-white shadow-sm"
                    : "bg-white border-slate-300 text-slate-600 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                {on && "✓ "}
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget">
          <select
            name="budget"
            value={values.budget}
            onChange={onChange}
            className={inputCls(false)}
          >
            <option value="">Select a range</option>
            {contactData.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline">
          <select
            name="timeline"
            value={values.timeline}
            onChange={onChange}
            className={inputCls(false)}
          >
            <option value="">When do you need it?</option>
            {contactData.timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project details" required error={errors.message}>
        <textarea
          name="message"
          value={values.message}
          onChange={(e) =>
            e.target.value.length <= MAX_MSG && onChange(e)
          }
          rows={6}
          placeholder="Describe your idea, the problem you want to solve, or the machines and systems involved..."
          className={inputCls(errors.message)}
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {values.message.length}/{MAX_MSG}
        </p>
      </Field>

      {status === "error" && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-700">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[var(--brand)] text-white font-semibold transition hover:bg-[var(--brand-dark)] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message →"
        )}
      </button>

      <p className="text-xs text-slate-400">
        By sending this form you agree that we may contact you about your
        enquiry. We never share your details.
      </p>
    </form>
  );
}