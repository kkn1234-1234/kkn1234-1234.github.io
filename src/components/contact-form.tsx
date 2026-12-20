"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { limits, validateContact, type ContactErrors, type ContactFields } from "@/lib/contact";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; message: string };

const fieldList: { name: keyof ContactFields; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
];

export function ContactForm({ email }: { email: string }) {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const opened = useRef(0);

  useEffect(() => {
    opened.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as ContactFields & { website: string };
    const found = validateContact(data);
    setErrors(found);
    const first = fieldList.find((field) => found[field.name]);
    if (first) {
      form.querySelector<HTMLElement>(`[name=${first.name}]`)?.focus();
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, elapsed: Date.now() - opened.current }),
      });
      if (response.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      setStatus({
        kind: "failed",
        message:
          response.status === 429
            ? `That’s several messages in a row. Wait ten minutes, or email ${email}.`
            : `Your message wasn’t sent. Try again, or email ${email}.`,
      });
    } catch {
      setStatus({ kind: "failed", message: `You seem to be offline. Try again, or email ${email}.` });
    }
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5">
      {fieldList.map((field) => {
        const error = errors[field.name];
        const shared = {
          id: `contact-${field.name}`,
          name: field.name,
          maxLength: limits[field.name],
          required: true,
          className: "field",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `contact-${field.name}-error` : undefined,
        };
        return (
          <div key={field.name}>
            <label htmlFor={shared.id} className="mb-1.5 block font-medium">
              {field.label}
            </label>
            {field.name === "message" ? (
              <textarea {...shared} rows={5} />
            ) : (
              <input {...shared} type={field.type ?? "text"} autoComplete={field.autoComplete} />
            )}
            {error && (
              <p id={`contact-${field.name}-error`} className="mt-1.5 text-[0.9375rem] font-medium">
                {error}
              </p>
            )}
          </div>
        );
      })}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" disabled={status.kind === "sending"} className="button button-primary">
          {status.kind === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status" className="max-w-[40ch] text-[0.9375rem] text-muted">
          {status.kind === "sent" && "Sent. I’ll reply to the address you gave."}
          {status.kind === "failed" && status.message}
        </p>
      </div>
    </form>
  );
}
