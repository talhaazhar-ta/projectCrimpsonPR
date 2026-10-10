// Rules for the contact form. The WordPress plugin (../wordpress/crimson-pr-site) checks the same
// rules again on the server: change both together.
import { budgetOptions, serviceOptions } from "@/data/crimson-contact";

export const LIMITS = { name: 100, email: 254, phone: 24, company: 120, website: 200, country: 80, industry: 80, message: 1000 } as const;

export const SERVICE_IDS: readonly string[] = serviceOptions.map((s) => s.id);
export const BUDGET_VALUES: readonly string[] = budgetOptions;

export type ContactInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  country: string;
  industry: string;
  services: string[];
  budget: string;
  message: string;
};

export type ContactErrors = Partial<Record<"name" | "email" | "phone" | "company" | "website" | "country" | "industry" | "services" | "message", string>>;

// No whitespace, quotes, commas, angle brackets or parentheses: keeps the address safe to use as a mail header.
const EMAIL = /^[^\s@"<>,;:()[\]\\]+@[^\s@"<>,;:()[\]\\]+\.[^\s@"<>,;:()[\]\\]{2,}$/;
const PHONE_CHARS = /^[+\d\s().-]+$/;
// With or without a scheme: example.com, www.example.com/page, https://example.com.
const WEBSITE = /^(https?:\/\/)?[^\s/<>"']+\.[^\s/<>"']{2,}(\/[^\s<>"']*)?$/i;

export const isValidEmail = (v: string) => v.length <= LIMITS.email && EMAIL.test(v);

export function validateContact(v: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  const name = v.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > LIMITS.name) errors.name = `Please keep your name under ${LIMITS.name} characters.`;

  const email = v.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL.test(email) || email.length > LIMITS.email) errors.email = "Please enter a valid email address.";

  // Optional, but checked when given.
  const phone = v.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (phone && (!PHONE_CHARS.test(phone) || digits.length < 7 || digits.length > 15 || phone.length > LIMITS.phone)) {
    errors.phone = "Please enter a valid phone number, including the country code.";
  }

  const website = v.website.trim();
  if (website && (website.length > LIMITS.website || !WEBSITE.test(website))) errors.website = "Please enter a valid website address.";

  (["company", "country", "industry"] as const).forEach((k) => {
    if (v[k].trim().length > LIMITS[k]) errors[k] = `Please keep this under ${LIMITS[k]} characters.`;
  });

  if (!v.services.length) errors.services = "Choose at least one option.";
  else if (v.services.some((s) => !SERVICE_IDS.includes(s))) errors.services = "Please choose from the listed options.";

  if (v.message.length > LIMITS.message) errors.message = `Please keep your message under ${LIMITS.message} characters.`;
  return errors;
}
