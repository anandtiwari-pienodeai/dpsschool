"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

type FormData = {
  studentName: string;
  parentName: string;
  classApplied: string;
  phone: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const classOptions = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5",
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10",
];

const initial: FormData = {
  studentName: "",
  parentName: "",
  classApplied: "",
  phone: "",
  email: "",
  message: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.studentName.trim()) errors.studentName = "Student name is required.";
  if (!data.parentName.trim()) errors.parentName = "Parent/guardian name is required.";
  if (!data.classApplied) errors.classApplied = "Please select a class.";
  if (!/^\d{10}$/.test(data.phone.replace(/\s/g, "")))
    errors.phone = "Enter a valid 10-digit phone number.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Enter a valid email address.";
  return errors;
}

export default function AdmissionForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
      <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
        <CheckCircle2 className="w-14 h-14 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">Inquiry Submitted!</h3>
        <p className="text-green-700 text-sm">
          Thank you for your interest. Our admissions team will contact you within 1–2 working days.
        </p>
        <button
          onClick={() => { setSubmitted(false); setForm(initial); }}
          className="mt-6 px-5 py-2 rounded-lg bg-[#1e3a8a] text-white text-sm font-medium hover:bg-[#162d6e] transition-colors"
        >
          Submit Another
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
      <div className="grid sm:grid-cols-2 gap-5">
        <Field
          label="Student Name *"
          name="studentName"
          type="text"
          placeholder="Full name of student"
          value={form.studentName}
          error={errors.studentName}
          onChange={handleChange}
        />
        <Field
          label="Parent / Guardian Name *"
          name="parentName"
          type="text"
          placeholder="Father's / Mother's name"
          value={form.parentName}
          error={errors.parentName}
          onChange={handleChange}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        {/* Class select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Class Applying For *
          </label>
          <select
            name="classApplied"
            value={form.classApplied}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition ${
              errors.classApplied ? "border-red-400" : "border-gray-300"
            }`}
          >
            <option value="">Select class…</option>
            {classOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.classApplied && (
            <p className="mt-1 text-xs text-red-500">{errors.classApplied}</p>
          )}
        </div>

        <Field
          label="Phone Number *"
          name="phone"
          type="tel"
          placeholder="10-digit mobile number"
          value={form.phone}
          error={errors.phone}
          onChange={handleChange}
        />
      </div>

      <Field
        label="Email Address"
        name="email"
        type="email"
        placeholder="Optional — for written confirmation"
        value={form.email}
        error={errors.email}
        onChange={handleChange}
      />

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Message / Query
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={3}
          placeholder="Any specific questions or requirements…"
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg bg-[#1e3a8a] text-white font-semibold text-sm hover:bg-[#162d6e] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
      >
        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        {loading ? "Submitting…" : "Submit Inquiry"}
      </button>
    </form>
  );
}

// ─── Reusable field ───────────────────────────────────────────────────────────
function Field({
  label,
  name,
  type,
  placeholder,
  value,
  error,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition ${
          error ? "border-red-400" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
