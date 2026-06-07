"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initial: FormData = { name: "", email: "", phone: "", subject: "", message: "" };

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Your name is required.";
  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (data.phone && !/^\d{10}$/.test(data.phone.replace(/\s/g, "")))
    errors.phone = "Enter a valid 10-digit phone number.";
  if (!data.message.trim()) errors.message = "Message cannot be empty.";
  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    // TODO: connect to backend/email service (e.g., Resend, Nodemailer, Formspree)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
        <CheckCircle2 className="w-14 h-14 text-green-500 mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">Message Sent!</h3>
        <p className="text-green-700 text-sm">
          Thank you for reaching out. We will get back to you within 24 hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm(initial); }}
          className="mt-6 px-5 py-2 rounded-lg bg-[#1e3a8a] text-white text-sm font-medium hover:bg-[#162d6e] transition-colors"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-gray-100 shadow-sm rounded-2xl p-8 space-y-5"
    >
      <h3 className="text-lg font-bold text-gray-800 mb-2">Send us a Message</h3>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Your Name *" name="name" type="text" placeholder="Full name" value={form.name} error={errors.name} onChange={handleChange} />
        <Field label="Email Address *" name="email" type="email" placeholder="you@example.com" value={form.email} error={errors.email} onChange={handleChange} />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Phone" name="phone" type="tel" placeholder="10-digit number (optional)" value={form.phone} error={errors.phone} onChange={handleChange} />
        <Field label="Subject" name="subject" type="text" placeholder="What is this about?" value={form.subject} error={errors.subject} onChange={handleChange} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Your message…"
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition resize-none ${
            errors.message ? "border-red-400" : "border-gray-300"
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg bg-[#1e3a8a] text-white font-semibold text-sm hover:bg-[#162d6e] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

function Field({
  label, name, type, placeholder, value, error, onChange,
}: {
  label: string; name: string; type: string; placeholder: string;
  value: string; error?: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input
        type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition ${
          error ? "border-red-400" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
