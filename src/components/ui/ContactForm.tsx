"use client";

import { useState } from "react";

type Field = {
  name: string;
  label: string;
  code: string;
  type?: string;
  required?: boolean;
  full?: boolean;
  textarea?: boolean;
};

const fields: Field[] = [
  { name: "name", label: "Full name", code: "01", required: true },
  { name: "email", label: "Email address", code: "02", type: "email", required: true },
  { name: "phone", label: "Phone", code: "03", type: "tel" },
  { name: "location", label: "Site location", code: "04" },
  { name: "message", label: "Project description", code: "05", required: true, full: true, textarea: true },
];

type Status = "idle" | "sending" | "sent";

const inputBase =
  "w-full border-b border-slate-line bg-transparent pb-3 pt-1 text-base text-content-heading placeholder:text-content-muted/50 transition-colors focus:border-hivis focus:outline-none";

export default function ContactForm({ submitLabel = "Send Enquiry" }: { submitLabel?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Wire to API route / email service here.
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
          <label
            htmlFor={field.name}
            className="mb-4 flex items-baseline gap-3 font-mono text-[10px] tracking-[0.2em] text-content-muted"
          >
            <span className="text-hivis">/{field.code}</span>
            <span>
              {field.label.toUpperCase()}
              {field.required && <span className="ml-1 text-hivis">*</span>}
            </span>
          </label>

          {field.textarea ? (
            <textarea
              id={field.name}
              name={field.name}
              required={field.required}
              rows={4}
              placeholder="Site address, constraints, target outcome…"
              className={`${inputBase} resize-none`}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              required={field.required}
              className={inputBase}
            />
          )}
        </div>
      ))}

      <div className="flex flex-col items-start gap-5 pt-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-4 bg-hivis px-8 py-4 font-mono text-xs tracking-[0.2em] text-content-on-hivis transition-colors hover:bg-hivis-bright disabled:opacity-60"
        >
          {status === "sent"
            ? "RECEIVED ✓"
            : status === "sending"
            ? "SENDING…"
            : submitLabel.toUpperCase()}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>

        <span className="font-mono text-[10px] tracking-[0.15em] text-content-muted">
          RESPONSE WITHIN 24 HOURS
        </span>
      </div>
    </form>
  );
}