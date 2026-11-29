// Shared validation for the contact form (client and server).
export type ContactInput = {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  service?: string;
  industry?: string;
  message: string;
  consent: boolean;
  website?: string; // honeypot
  startedAt?: number; // ms timestamp when the form rendered
};

export type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message" | "consent", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(d: Partial<ContactInput>): FieldErrors {
  const e: FieldErrors = {};
  const name = (d.name ?? "").trim();
  const email = (d.email ?? "").trim();
  const message = (d.message ?? "").trim();
  if (name.length < 2 || name.length > 120) e.name = "Please enter your name.";
  if (!EMAIL.test(email) || email.length > 200) e.email = "Please enter a valid email address.";
  if (d.phone && !/^[+()\d\s-]{6,24}$/.test(d.phone.trim())) e.phone = "Please enter a valid phone number, or leave it blank.";
  if (message.length < 20) e.message = "Please tell us a little more (at least 20 characters).";
  if (message.length > 5000) e.message = "Please keep your message under 5,000 characters.";
  if (!d.consent) e.consent = "Please confirm we may use these details to respond.";
  return e;
}
