"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { groups, industries, getService, getIndustry } from "@/lib/content";
import { validateContact, type FieldErrors } from "@/lib/contact-schema";

const PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === "1";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [startedAt, setStartedAt] = useState(0);
  const [defaults, setDefaults] = useState({ service: "", industry: "" });
  useEffect(() => {
    setStartedAt(Date.now());
    // Pre-select from ?service= / ?industry= links on service and industry pages.
    const q = new URLSearchParams(window.location.search);
    const service = q.get("service") ?? "";
    const industry = q.get("industry") ?? "";
    setDefaults({ service: getService(service) ? service : "", industry: getIndustry(industry) ? industry : "" });
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      company: String(fd.get("company") ?? "") || undefined,
      phone: String(fd.get("phone") ?? "") || undefined,
      service: String(fd.get("service") ?? "") || undefined,
      industry: String(fd.get("industry") ?? "") || undefined,
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt,
    };
    const v = validateContact(data);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      (e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (PREVIEW) {
      setMessage("This is a design preview, so the form isn't connected. Please email info@manuvantar.com.");
      setState("error");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (res.ok && json.ok) {
        setState("sent");
      } else {
        if (json.errors) setErrors(json.errors);
        setMessage(json.error ?? "Please check the highlighted fields.");
        setState("error");
      }
    } catch {
      setMessage("Network error. Please try again or email info@manuvantar.com.");
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <span className="grid size-12 place-items-center rounded-full bg-accent text-paper"><Check /></span>
        <h2 className="t-h2 mt-8">Thank you.</h2>
        <p className="t-lead mt-4 text-ink-2">Your message has been sent. We'll reply to the email address you provided.</p>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) =>
    errors[k] ? <p id={`${k}-error`} className="mt-2 text-sm text-[#b42318]">{errors[k]}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      <div className="hidden" aria-hidden>
        <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <label htmlFor="name" className="t-label text-muted">Name *</label>
        <input id="name" name="name" autoComplete="name" className="field" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="t-label text-muted">Email *</label>
        <input id="email" name="email" type="email" autoComplete="email" className="field" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="company" className="t-label text-muted">Company</label>
        <input id="company" name="company" autoComplete="organization" className="field" />
      </div>
      <div>
        <label htmlFor="phone" className="t-label text-muted">Phone</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="service" className="t-label text-muted">Service of interest</label>
        <select id="service" name="service" key={"s" + defaults.service} defaultValue={defaults.service} className="field">
          <option value="">Not sure yet</option>
          {groups.map((g) => (
            <optgroup key={g.id} label={g.name}>
              {g.services.map((s) => (<option key={s} value={s}>{getService(s)!.name}</option>))}
            </optgroup>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="industry" className="t-label text-muted">Industry</label>
        <select id="industry" name="industry" key={"i" + defaults.industry} defaultValue={defaults.industry} className="field">
          <option value="">Select</option>
          {industries.map((i) => (<option key={i.slug} value={i.slug}>{i.name}</option>))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="t-label text-muted">Your requirement *</label>
        <textarea id="message" name="message" rows={5} className="field resize-y" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-ink-2">
          <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-[var(--color-accent)]" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "consent-error" : undefined} />
          <span>I agree that Manuvantar Technologies may use these details to respond to my enquiry. See the <a href="/privacy" className="underline">privacy policy</a>.</span>
        </label>
        {err("consent")}
      </div>
      <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn btn-ink disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send enquiry"} <ArrowUpRight size={16} className="arrow" />
        </button>
        {state === "error" && <p role="alert" className="text-sm text-[#b42318]">{message}</p>}
      </div>
    </form>
  );
}
