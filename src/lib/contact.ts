/** Validation shared by the form and the server, so both give the same answer. */

export type ContactFields = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export const limits = { name: 100, email: 200, message: 4000 } as const;

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!fields.name.trim()) errors.name = "Enter your name.";
  else if (fields.name.length > limits.name) errors.name = `Keep this under ${limits.name} characters.`;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) || fields.email.length > limits.email)
    errors.email = "Enter an email address I can reply to, like name@company.com.";

  if (fields.message.trim().length < 10) errors.message = "Write at least a sentence so I know how to help.";
  else if (fields.message.length > limits.message)
    errors.message = `Keep this under ${limits.message} characters.`;
  return errors;
}

/** The form is shown only when the server can really deliver a message. */
export const contactFormEnabled = () =>
  process.env.NEXT_PUBLIC_DEPLOY_TARGET !== "github-pages" &&
  Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_FROM_EMAIL);
