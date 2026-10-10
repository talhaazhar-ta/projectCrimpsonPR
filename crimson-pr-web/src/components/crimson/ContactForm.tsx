"use client";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { contact, cta, EXTERNAL, formsBase } from "@/data/crimson-site";
import { budgetOptions, replyNote, serviceOptions } from "@/data/crimson-contact";
import { BUDGET_VALUES, LIMITS, SERVICE_IDS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact-schema";

type Status = "idle" | "sending" | "success" | "error";
type FieldName = keyof ContactErrors;

const EMPTY: ContactInput = { name: "", email: "", phone: "", company: "", website: "", country: "", industry: "", services: [], budget: "", message: "" };
const DRAFT_KEY = "cr-contact-draft";
const FIELD_ORDER: FieldName[] = ["name", "email", "company", "website", "country", "industry", "services", "phone", "message"];
const FIELD_ID: Record<FieldName, string> = {
  name: "cr-c-name",
  email: "cr-c-email",
  phone: "cr-c-phone",
  company: "cr-c-company",
  website: "cr-c-website",
  country: "cr-c-country",
  industry: "cr-c-industry",
  services: "cr-c-services",
  message: "cr-c-message",
};

const since = (t: number) => Date.now() - t;
const SEND_TIMEOUT_MS = 20_000;
const text = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

const readDraft = (): ContactInput | null => {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d !== "object") return null;
    // Storage can be stale or edited: only accept values the form could have produced.
    return {
      name: text(d.name, LIMITS.name + 20),
      email: text(d.email, LIMITS.email + 20),
      phone: text(d.phone, LIMITS.phone + 10),
      company: text(d.company, LIMITS.company + 20),
      website: text(d.website, LIMITS.website + 20),
      country: text(d.country, LIMITS.country + 20),
      industry: text(d.industry, LIMITS.industry + 20),
      services: Array.isArray(d.services) ? d.services.filter((s: unknown): s is string => typeof s === "string" && SERVICE_IDS.includes(s)) : [],
      budget: typeof d.budget === "string" && BUDGET_VALUES.includes(d.budget) ? d.budget : "",
      message: text(d.message, LIMITS.message + 200),
    };
  } catch {
    return null;
  }
};
const writeDraft = (v: ContactInput | null) => {
  try {
    if (v) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(v));
    else sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    /* storage unavailable: the form still works */
  }
};

export default function ContactForm() {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [touched, setTouched] = useState<Set<FieldName>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [sentName, setSentName] = useState("");
  const [fax, setFax] = useState(""); // honeypot
  const openedAt = useRef(0);
  const [hydrated, setHydrated] = useState(false);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const thanksRef = useRef<HTMLHeadingElement | null>(null);

  // Restore a draft (so a reload doesn't lose the message) and apply ?service= and ?message= deep links.
  useEffect(() => {
    openedAt.current = Date.now();
    let next = readDraft() ?? EMPTY;
    const params = new URLSearchParams(window.location.search);
    const wanted = params.getAll("service");
    const add = wanted.filter((w, i) => serviceOptions.some((s) => s.id === w) && wanted.indexOf(w) === i && !next.services.includes(w));
    if (add.length) next = { ...next, services: [...next.services, ...add] };
    // A brief passed from another page (e.g. the media finder) never replaces what the visitor already wrote.
    const brief = (params.get("message") ?? "").slice(0, LIMITS.message);
    if (brief && !next.message) next = { ...next, message: brief };
    // Draft/query values only exist in the browser, so they can only be applied after mount.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (next !== EMPTY) setValues(next);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!hydrated || status === "success") return;
    const hasContent = values.name || values.email || values.phone || values.company || values.website || values.country || values.industry || values.message || values.services.length || values.budget;
    writeDraft(hasContent ? values : null);
  }, [values, status, hydrated]);

  const errors: ContactErrors = validateContact(values);
  // Server-side field errors stay until the user edits that field again.
  (Object.keys(serverErrors) as FieldName[]).forEach((k) => {
    if (serverErrors[k] && !errors[k]) errors[k] = serverErrors[k];
  });
  const visible = (k: FieldName) => (submitted || touched.has(k) ? errors[k] : undefined);
  const visibleKeys = FIELD_ORDER.filter((k) => visible(k));

  const set = useCallback(<K extends keyof ContactInput>(key: K, value: ContactInput[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setServerErrors((e) => (key in e ? { ...e, [key]: undefined } : e));
    setStatus((s) => (s === "error" ? "idle" : s));
  }, []);

  const blur = (k: FieldName) => setTouched((t) => (t.has(k) ? t : new Set(t).add(k)));

  const toggleService = (id: string) => {
    setTouched((t) => new Set(t).add("services"));
    set("services", values.services.includes(id) ? values.services.filter((s) => s !== id) : [...values.services, id]);
  };

  const focusField = (k: FieldName) => {
    const el = document.getElementById(FIELD_ID[k]);
    const target = k === "services" ? (el?.querySelector("input") as HTMLElement | null) : el;
    target?.focus();
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setSubmitted(true);
    if (FIELD_ORDER.some((k) => errors[k])) {
      // Let the summary render, then move focus to it.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    setServerMsg("");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), SEND_TIMEOUT_MS);
    try {
      const res = await fetch(`${formsBase}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({ ...values, fax, elapsed: since(openedAt.current) }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSentName(values.name.trim().split(/\s+/)[0] ?? "");
        setStatus("success");
        writeDraft(null);
        requestAnimationFrame(() => thanksRef.current?.focus());
        return;
      }
      if (data.errors) {
        setServerErrors(data.errors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setServerMsg(data.message || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMsg(ctrl.signal.aborted ? "The request took too long." : "We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    } finally {
      clearTimeout(timer);
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setTouched(new Set());
    setSubmitted(false);
    setServerErrors({});
    setStatus("idle");
    openedAt.current = Date.now();
  };

  if (status === "success") {
    return (
      <div className="cr-formdone" role="status">
        <span className="cr-formdone__mark" aria-hidden="true"><i className="fas fa-check" /></span>
        <h3 ref={thanksRef} tabIndex={-1} className="cr-h3">Thank you{sentName ? `, ${sentName}` : ""}. Your message is on its way.</h3>
        <p>{replyNote} In the meantime, you can book a time that suits you.</p>
        <div className="cr-faq-item__actions">
          <a href={contact.consultUrl} {...EXTERNAL} className="cr-btn cr-btn--primary">{cta.secondary}</a>
          <button type="button" className="cr-btn cr-btn--outline" onClick={reset}>Send another message</button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  const fieldProps = (k: FieldName) => ({
    id: FIELD_ID[k],
    "aria-invalid": visible(k) ? true : undefined,
    "aria-describedby": visible(k) ? `${FIELD_ID[k]}-err` : undefined,
    onBlur: () => blur(k),
  });
  const err = (k: FieldName) =>
    visible(k) ? <p id={`${FIELD_ID[k]}-err`} className="cr-field__err">{errors[k]}</p> : null;

  return (
    <form className="cr-form" onSubmit={onSubmit} noValidate aria-busy={sending}>
      {visibleKeys.length > 0 && submitted && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="cr-form__summary">
          <strong>Please fix the following:</strong>
          <ul>
            {visibleKeys.map((k) => (
              <li key={k}>
                <a href={`#${FIELD_ID[k]}`} onClick={(e) => { e.preventDefault(); focusField(k); }}>{errors[k]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <noscript>
        <p className="cr-form__fail">This form needs JavaScript. Please email us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</p>
      </noscript>

      <div className="row g-3 g-md-4">
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.name}>Name <span aria-hidden="true">*</span></label>
          <input
            {...fieldProps("name")}
            type="text" name="name" autoComplete="name" required maxLength={LIMITS.name + 20}
            value={values.name} onChange={(e) => set("name", e.target.value)}
          />
          {err("name")}
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.email}>Email <span aria-hidden="true">*</span></label>
          <input
            {...fieldProps("email")}
            type="email" name="email" inputMode="email" autoComplete="email" required maxLength={LIMITS.email + 20}
            value={values.email} onChange={(e) => set("email", e.target.value)}
          />
          {err("email")}
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.company}>Company <span className="cr-field__opt">(optional)</span></label>
          <input
            {...fieldProps("company")}
            type="text" name="organization" autoComplete="organization" maxLength={LIMITS.company + 20}
            value={values.company} onChange={(e) => set("company", e.target.value)}
          />
          {err("company")}
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.website}>Website <span className="cr-field__opt">(optional)</span></label>
          <input
            {...fieldProps("website")}
            type="text" name="website" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} maxLength={LIMITS.website + 20}
            placeholder="yourcompany.com"
            value={values.website} onChange={(e) => set("website", e.target.value)}
          />
          {err("website")}
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.country}>Country <span className="cr-field__opt">(optional)</span></label>
          <input
            {...fieldProps("country")}
            type="text" name="country" autoComplete="country-name" maxLength={LIMITS.country + 20}
            value={values.country} onChange={(e) => set("country", e.target.value)}
          />
          {err("country")}
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.industry}>Industry <span className="cr-field__opt">(optional)</span></label>
          <input
            {...fieldProps("industry")}
            type="text" name="industry" maxLength={LIMITS.industry + 20}
            value={values.industry} onChange={(e) => set("industry", e.target.value)}
          />
          {err("industry")}
        </div>

        <div className="col-12 cr-field">
          <fieldset
            id={FIELD_ID.services}
            aria-describedby={visible("services") ? `${FIELD_ID.services}-err` : undefined}
          >
            <legend>What do you need help with? <span aria-hidden="true">*</span></legend>
            <div className="cr-chips">
              {serviceOptions.map((s) => {
                const on = values.services.includes(s.id);
                return (
                  <label key={s.id} className={`cr-chip${on ? " is-on" : ""}`}>
                    <input type="checkbox" name="services" value={s.id} checked={on} onChange={() => toggleService(s.id)} />
                    <span>{s.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          {err("services")}
        </div>

        <div className="col-md-6 cr-field">
          <label htmlFor="cr-c-budget">Budget range <span className="cr-field__opt">(optional)</span></label>
          <select id="cr-c-budget" name="budget" value={values.budget} onChange={(e) => set("budget", e.target.value)}>
            <option value="">Select a range</option>
            {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="col-md-6 cr-field">
          <label htmlFor={FIELD_ID.phone}>Phone <span className="cr-field__opt">(optional)</span></label>
          <input
            {...fieldProps("phone")}
            type="tel" name="phone" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone + 10}
            value={values.phone} onChange={(e) => set("phone", e.target.value)}
          />
          {err("phone")}
        </div>

        <div className="col-12 cr-field">
          <label htmlFor={FIELD_ID.message}>Tell us about your project <span className="cr-field__opt">(optional)</span></label>
          <textarea
            {...fieldProps("message")}
            name="message" rows={5} maxLength={LIMITS.message + 200}
            placeholder="What you are building or launching, who you want to reach and your timeline."
            value={values.message} onChange={(e) => set("message", e.target.value)}
          />
          <p className={`cr-field__count${values.message.length > LIMITS.message ? " is-over" : ""}`}>
            {values.message.length} / {LIMITS.message}
          </p>
          {err("message")}
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div className="cr-hp" aria-hidden="true">
        <label>Fax<input type="text" name="fax" tabIndex={-1} autoComplete="off" value={fax} onChange={(e) => setFax(e.target.value)} /></label>
      </div>

      {status === "error" && (
        <p className="cr-form__fail" role="alert">
          {serverMsg} You can also email us at <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      )}

      <div className="cr-form__foot">
        <button type="submit" className="cr-btn cr-btn--primary" disabled={sending}>
          {sending ? "Sending…" : "Start the conversation"}
        </button>
        <p>Fields marked * are required. We only use your details to reply to you.</p>
      </div>
    </form>
  );
}
