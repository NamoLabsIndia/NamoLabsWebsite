"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { paintPlate } from "@/lib/plates";
import type { Plate as PlateKind } from "@/lib/site-content";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function Arrow({ className = "h-3 w-3", dir = "right" }: { className?: string; dir?: "right" | "left" }) {
  return (
    <svg viewBox="0 0 12 12" aria-hidden className={`${className} ${dir === "left" ? "rotate-180" : ""}`} fill="none">
      <path d="M1 6h9.5M6.5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

// Opens the contact drawer, optionally preselecting what the visitor is interested in.
export function openContact(interest?: string) {
  window.dispatchEvent(new CustomEvent("rebellion:contact", { detail: interest ?? "" }));
}

const btnBase =
  "label group inline-flex h-9 items-center gap-6 px-3 transition-colors duration-300 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-1";
const btnTones = {
  rb: "bg-rb text-white hover:bg-char",
  dark: "bg-char text-white hover:bg-white hover:text-char",
  light: "bg-white text-char hover:bg-rb hover:text-white",
} as const;

type BtnProps = {
  children: ReactNode;
  tone?: keyof typeof btnTones;
  className?: string;
} & ({ href: string; external?: boolean; onClick?: never } | { onClick: () => void; href?: never; external?: never });

export function Btn({ children, tone = "rb", className = "", ...rest }: BtnProps) {
  const cls = `${btnBase} ${btnTones[tone]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  if ("onClick" in rest && rest.onClick) {
    return (
      <button type="button" onClick={rest.onClick} className={cls}>
        {inner}
      </button>
    );
  }
  const { href, external } = rest as { href: string; external?: boolean };
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

// Heading whose lines rise into place from behind a mask.
export function Lines({
  lines,
  className = "",
  as: Tag = "h2",
  delay = 0,
  id,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={{ y: "105%" }}
            animate={inView ? { y: "0%" } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.08 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// A generated monochrome image. Painted after first render so it never blocks the page.
export function Plate({
  kind,
  seed = 1,
  w = 1200,
  h = 800,
  className = "",
  alt = "",
}: {
  kind: PlateKind;
  seed?: number;
  w?: number;
  h?: number;
  className?: string;
  alt?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    const run = () => alive && setSrc(paintPlate(kind, seed, w, h));
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    if (ric) ric(run);
    else setTimeout(run, 30);
    return () => {
      alive = false;
    };
  }, [kind, seed, w, h]);
  return (
    <div className={`relative overflow-hidden bg-[#9a9a9a] ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined}>
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" aria-hidden className="absolute inset-0 h-full w-full animate-[fadeIn_0.8s_ease-out] object-cover" />
      )}
    </div>
  );
}
