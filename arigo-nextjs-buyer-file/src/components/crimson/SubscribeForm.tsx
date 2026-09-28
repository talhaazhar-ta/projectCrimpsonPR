"use client";
import { FormEvent, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    const value = email.trim();
    if (!EMAIL.test(value)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      // TODO: send `value` to the newsletter provider (Mailchimp, etc.).
      await new Promise((r) => setTimeout(r, 600));
      setStatus("success");
      setMessage("Thanks, you're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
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
      <p id="cr-email-msg" className={`cr-subscribe__msg is-${status}`} aria-live="polite">{message}</p>
    </form>
  );
}
