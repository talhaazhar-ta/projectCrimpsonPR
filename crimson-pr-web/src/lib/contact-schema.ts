// Shared by the contact form (client) and /api/contact (server) so the rules can't drift.
import { serviceOptions, visaOptions } from "@/data/crimson-contact";

export const LIMITS = { name: 100, email: 254, phone: 24, message: 1000 } as const;

export const SERVICE_IDS: readonly string[] = serviceOptions.map((s) => s.id);
export const VISA_VALUES: readonly string[] = visaOptions;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  services: string[];
  visa: string;
  message: string;
};

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "services" | "message", string>>;

// No whitespace, quotes, commas, angle brackets or parentheses: keeps the address safe to use as a mail header.
const EMAIL = /^[^\s@"<>,;:()[\]\\]+@[^\s@"<>,;:()[\]\\]+\.[^\s@"<>,;:()[\]\\]{2,}$/;
const PHONE_CHARS = /^[+\d\s().-]+$/;

export const isValidEmail = (v: string) => v.length <= LIMITS.email && EMAIL.test(v);

export function validateContact(v: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = v.name.trim();
  if (!name) errors.name = "Please enter your full name.";
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  const email = v.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";

  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (!phone) errors.phone = "Please enter your phone number.";
  else if (!PHONE_CHARS.test(phone) || digits.length < 7 || digits.length > 15 || phone.length > LIMITS.phone) {
    errors.phone = "Please enter a valid phone number, including the country code.";
  }

  if (!v.services.length) errors.services = "Choose at least one service.";
  else if (v.services.some((s) => !SERVICE_IDS.includes(s))) errors.services = "Please choose from the listed services.";

  if (v.message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  return errors;
}
