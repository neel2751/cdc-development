"use client";

import { useState } from "react";

type Variant = "default" | "onTeal";

type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  full?: boolean;
  textarea?: boolean;
};

const fields: Field[] = [
  { name: "firstName", label: "First name", required: true },
  { name: "lastName", label: "Last name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "company", label: "Company name", required: true },
  { name: "message", label: "Your message", required: true, full: true, textarea: true },
];

type Status = "idle" | "sending" | "sent";

export default function ContactForm({
  submitLabel = "Submit",
  variant = "default",
}: {
  submitLabel?: string;
  variant?: Variant;
}) {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 900);
  };

  const onTeal = variant === "onTeal";

  const labelCls = onTeal
    ? "mb-2 block text-sm font-semibold text-white"
    : "mb-2 block text-sm font-medium text-content-body";

  const inputCls = onTeal
    ? "w-full border border-teal-400 bg-teal px-4 py-3 text-white placeholder:text-white/50 focus:border-hivis focus:outline-none"
    : "w-full border border-line bg-paper px-4 py-3 text-content-ink focus:border-teal-600 focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
          <label
            htmlFor={field.name}
            style={onTeal ? { color: "#FFFFFF" } : undefined}
            className="mb-2 block text-sm font-semibold text-content-body"
          >
            {field.label} {field.required && <span className="text-hivis">*</span>}
          </label>
          {field.textarea ? (
            <textarea
              id={field.name}
              name={field.name}
              required={field.required}
              rows={5}
              className={`${inputCls} resize-none`}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              required={field.required}
              className={inputCls}
            />
          )}
        </div>
      ))}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className={`inline-block px-8 py-4 text-sm font-semibold transition-colors disabled:opacity-60 ${
            onTeal
              ? "bg-hivis text-teal hover:bg-hivis-soft"
              : "bg-teal-600 text-white hover:bg-teal"
          }`}
        >
          {status === "sent" ? "Sent ✓" : status === "sending" ? "Sending…" : submitLabel}
        </button>
        <p className={`mt-4 text-sm ${onTeal ? "text-white/80" : "text-content-muted"}`}>
          We respond within 24 hours.
        </p>
      </div>
    </form>
  );
}