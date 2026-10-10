"use client";
import { FormEvent, useState } from "react";
import { formsBase } from "@/data/crimson-site";
import { isValidEmail } from "@/lib/contact-schema";

type Status = "idle" | "loading" | "success" | "error";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    const value = email.trim();
    if (!isValidEmail(value)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15_000);
    let failure = "Something went wrong. Please try again.";
    try {
      const res = await fetch(`${formsBase}/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, company: honeypot }),
        signal: ctrl.signal,
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        setMessage("Thanks, you're on the list.");
        setEmail("");
        return;
      }
      if (data?.message) failure = data.message;
    } catch {
      if (ctrl.signal.aborted) failure = "That took too long. Please check your connection and try again.";
    } finally {
      clearTimeout(timer);
    }
    setStatus("error");
    setMessage(failure);
  };

  const invalid = status === "error";

  return (
    <form className="cr-subscribe" onSubmit={onSubmit} noValidate>
      <div className="cr-subscribe__row">
        <label htmlFor="cr-email" className="visually-hidden">Email address</label>
        <input
          id="cr-email"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle" && status !== "loading") setStatus("idle");
          }}
          aria-invalid={invalid}
          aria-describedby="cr-email-msg"
          maxLength={254}
          required
        />
        <button type="submit" className="cr-btn cr-btn--primary" disabled={status === "loading"}>
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div className="cr-hp" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>
      <p id="cr-email-msg" className={`cr-subscribe__msg is-${status}`} aria-live="polite">{message}</p>
    </form>
  );
}
