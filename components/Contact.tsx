"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { personal } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

// To wire this form up to a real inbox:
// 1) Create a free form endpoint at https://formspree.io (or use Resend, EmailJS, etc.)
// 2) Set NEXT_PUBLIC_FORM_ENDPOINT in your .env.local to that endpoint URL
// 3) The form below will POST to it automatically once the variable is set.
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!FORM_ENDPOINT) {
      setStatus("error");
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="border-t border-line/60 bg-surface/40 py-16 sm:py-20 lg:py-28">
      <div className="section-shell">
        <SectionHeading
          kicker="Contact"
          title="Let's build something meaningful."
          description="Open to frontend and full-stack roles — reach out directly or send a message below."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1fr]">
          <Reveal className="space-y-4">
            <ContactLink
              icon={<Mail size={18} />}
              label={personal.email}
              href={`mailto:${personal.email}`}
            />
            <ContactLink
              icon={<Linkedin size={18} />}
              label={personal.linkedinHandle}
              href={personal.linkedin}
              external
            />
            <ContactLink
              icon={<Github size={18} />}
              label={personal.githubHandle}
              href={personal.github}
              external
            />
            <ContactLink
              icon={<MapPin size={18} />}
              label={personal.location}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-signal-soft"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-canvas transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
              >
                <Send size={16} />
                {status === "sending" ? "Sending…" : "Send message"}
              </button>

              {status === "sent" && (
                <p className="text-sm text-emerald-400">
                  Thanks — your message is on its way.
                </p>
              )}
              {status === "error" && !FORM_ENDPOINT && (
                <p className="text-sm text-faint">
                  This form isn&apos;t connected to an inbox yet. Set{" "}
                  <code className="font-mono text-muted">NEXT_PUBLIC_FORM_ENDPOINT</code>{" "}
                  in your environment (see README), or email{" "}
                  <a href={`mailto:${personal.email}`} className="text-signal-soft">
                    {personal.email}
                  </a>{" "}
                  directly for now.
                </p>
              )}
              {status === "error" && FORM_ENDPOINT && (
                <p className="text-sm text-red-400">
                  Something went wrong sending your message. Please email{" "}
                  {personal.email} directly.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  icon,
  label,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:border-signal-dim">
      <span className="text-signal-soft">{icon}</span>
      <span className="text-[15px] text-ink">{label}</span>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="block"
    >
      {content}
    </a>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-[15px] text-ink outline-none transition-colors focus:border-signal-soft"
      />
    </div>
  );
}
