"use client";

import { useState } from "react";
import { CheckIcon } from "@/components/icons";
import { CONTACT_OPTIONS } from "@/lib/data";

type Values = { name: string; email: string; phone: string; service: string; message: string };
const EMPTY: Values = { name: "", email: "", phone: "", service: "", message: "" };

export default function ContactForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [hp, setHp] = useState(""); // honeypot
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setV((s) => ({ ...s, [k]: e.target.value }));
    setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hp.trim()) {
      setSent(true); // bot — never log, never error
      return;
    }
    const errs: typeof errors = {};
    if (!v.name.trim()) errs.name = "Please enter your name.";
    if (!v.email.trim()) errs.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errs.email = "Please enter a valid email address.";
    if (!v.service) errs.service = "Please select a service.";
    if (!v.message.trim()) errs.message = "Please write a short message.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // No backend in this build — show the success panel (same as original flow).
    setSent(true);
  };

  if (sent) {
    return (
      <div className="csuccess">
        <span className="okic">
          <CheckIcon />
        </span>
        <h2>Message Sent</h2>
        <p className="mut">
          Thank you for reaching out. I will read your message and get back to you by email as soon
          as I can.
        </p>
        <button
          className="btn ghost"
          type="button"
          onClick={() => {
            setV(EMPTY);
            setSent(false);
          }}
        >
          Write Another Message
        </button>
      </div>
    );
  }

  const err = (k: keyof Values) => (errors[k] ? <small className="err">{errors[k]}</small> : <small className="err" />);

  return (
    <form className="cform" onSubmit={submit} noValidate>
      <h2>Send a Message</h2>
      <p className="mut csub">Share a few details and I will reply by email.</p>

      <div className="hp" aria-hidden>
        {/* honeypot */}
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
        </label>
      </div>

      <div className="frow">
        <div className="field">
          <label htmlFor="f-name">
            Your Name <i aria-hidden>*</i>
          </label>
          <input
            id="f-name"
            name="name"
            type="text"
            autoComplete="name"
            value={v.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
          />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor="f-email">
            Email Address <i aria-hidden>*</i>
          </label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            value={v.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
          />
          {err("email")}
        </div>
      </div>

      <div className="field">
        <label htmlFor="f-phone">Phone / WhatsApp</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} />
        {err("phone")}
      </div>

      <div className="field">
        <label htmlFor="f-service">
          Service Needed <i aria-hidden>*</i>
        </label>
        <select id="f-service" name="service" value={v.service} onChange={set("service")} aria-invalid={!!errors.service}>
          <option value="">Select a service</option>
          {CONTACT_OPTIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {err("service")}
      </div>

      <div className="field">
        <label htmlFor="f-message">
          Your Message <i aria-hidden>*</i>
        </label>
        <textarea id="f-message" name="message" rows={5} value={v.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {err("message")}
      </div>

      <button className="btn" type="submit">
        <span>Send Message</span>
      </button>

      <p className="priv">
        <CheckIcon /> Your details stay private and are only used to reply to your message.
      </p>
      <p className="form-msg" role="alert" hidden></p>
    </form>
  );
}
