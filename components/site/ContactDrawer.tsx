"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, interests } from "@/lib/site-content";
import { Arrow, EASE } from "./ui";

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

const field =
  "h-11 w-full border-b border-char/25 bg-transparent px-0 text-[13px] text-char placeholder:text-char/45 transition-colors focus:border-rb focus:outline-none";

// Contact form in a side drawer. Opens from any "Contact" button, from links
// to /#contact, and posts to the existing /api/contact route.
export default function ContactDrawer() {
  const [open, setOpen] = useState(false);
  const [interest, setInterest] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const panelRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = useCallback((topic?: string) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    if (topic && (interests as readonly string[]).includes(topic)) setInterest(topic);
    setStatus({ kind: "idle" });
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === "#contact") history.replaceState(null, "", window.location.pathname);
    lastFocus.current?.focus();
  }, []);

  useEffect(() => {
    const onEvt = (e: Event) => show((e as CustomEvent<string>).detail);
    const onHash = () => window.location.hash === "#contact" && show();
    window.addEventListener("rebellion:contact", onEvt);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      window.removeEventListener("rebellion:contact", onEvt);
      window.removeEventListener("hashchange", onHash);
    };
  }, [show]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>("input,select,textarea")?.focus(), 450);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, close]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const topic = String(fd.get("interest") || "").trim();
    const message = String(fd.get("message") || "").trim();
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          name: String(fd.get("name") || "").trim(),
          email: String(fd.get("email") || "").trim(),
          company: String(fd.get("company") || "").trim(),
          message: topic ? `Interested in: ${topic}\n\n${message}` : message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong. Please try again.");
      setStatus({ kind: "ok" });
      form.reset();
      setInterest("");
    } catch (err) {
      setStatus({
        kind: "error",
        message: `${err instanceof Error ? err.message : "Something went wrong."} You can also email us at ${CONTACT_EMAIL}.`,
      });
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div id="contact" className="fixed inset-0 z-[70]">
          <motion.button
            type="button"
            aria-label="Close contact form"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 cursor-default bg-char/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[560px] flex-col overflow-y-auto bg-paper text-char"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <div className="flex items-start justify-between bg-rb px-6 pb-8 pt-6 [clip-path:polygon(0_0,100%_0,100%_100%,40px_100%,0_calc(100%-40px))] md:px-8">
              <div>
                <p className="label">Contact</p>
                <h2 id="contact-title" className="display mt-8 text-[clamp(30px,4vw,44px)]">
                  Let&apos;s build
                  <br />
                  what&apos;s next.
                </h2>
              </div>
              <button type="button" onClick={close} className="label flex h-8 items-center gap-3 bg-char px-3 text-white hover:bg-white hover:text-char">
                Close
                <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden>
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <form onSubmit={submit} className="flex flex-1 flex-col gap-5 px-6 pb-8 pt-8 md:px-8">
              <label className="block">
                <span className="label text-char/60">Name *</span>
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block">
                <span className="label text-char/60">Email *</span>
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block">
                <span className="label text-char/60">Organisation</span>
                <input name="company" autoComplete="organization" className={field} />
              </label>
              <label className="block">
                <span className="label text-char/60">Interested in</span>
                <select name="interest" value={interest} onChange={(e) => setInterest(e.target.value)} className={field}>
                  <option value="">Choose a topic</option>
                  {interests.map((i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="label text-char/60">Message *</span>
                <textarea name="message" required rows={4} className={`${field} h-auto resize-none py-3`} />
              </label>
              <label className="flex items-start gap-3 text-[11px] leading-[1.6]">
                <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#E7553D]" />
                <span>
                  I agree to Rebellion handling my details as described in the{" "}
                  <Link href="/privacy" className="underline underline-offset-2" onClick={close}>
                    privacy policy
                  </Link>
                  .
                </span>
              </label>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status.kind === "sending"}
                  className="label group inline-flex h-10 items-center gap-8 bg-char px-4 text-white transition-colors hover:bg-rb disabled:opacity-60"
                >
                  {status.kind === "sending" ? "Sending…" : "Send message"}
                  <Arrow className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              <p aria-live="polite" className={`text-[11.5px] ${status.kind === "error" ? "text-rb-deep" : "text-char"}`}>
                {status.kind === "ok" && "Thanks, your message is on its way. We'll reply soon."}
                {status.kind === "error" && status.message}
              </p>

              <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-char/15 pt-6 text-[11.5px]">
                <div>
                  <dt className="label text-char/50">Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-rb">
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="label text-char/50">Phone</dt>
                  <dd className="mt-2">
                    <a href={`tel:${CONTACT_PHONE_HREF}`} className="hover:text-rb">
                      {CONTACT_PHONE}
                    </a>
                  </dd>
                </div>
              </dl>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
