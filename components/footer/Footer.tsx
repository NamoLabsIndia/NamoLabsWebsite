"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";


const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);


const InstaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm3.98-10.169a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
  </svg>
);

// Footer links point only to pages that actually exist. Aspirational routes
// (/docs, /blog, /resources/*, /press, /privacy, /terms, etc.) were removed —
// they 404'd site-wide, wasting crawl budget and breaking UX on every page.
const columns = [
  {
    heading: "PLATFORM",
    links: [
      { label: "QSCL SDK", href: "/#qscl-timer" },
      { label: "DAFS Platform", href: "/platform/dafs" },
      { label: "TierraTrace", href: "https://www.tierratrace.in" },
    ],
  },
  {
    heading: "RESEARCH",
    links: [
      { label: "All Research", href: "/research" },
      { label: "Cryptography", href: "/research/cryptography" },
      { label: "Blockchain", href: "/research/blockchain" },
      { label: "Artificial Intelligence", href: "/research/ai" },
      { label: "Quantum", href: "/research/quantum" },
      { label: "Cloud", href: "/research/cloud" },
    ],
  },
  {
    heading: "SOLUTIONS",
    links: [
      { label: "Governments", href: "/solutions/governments" },
      { label: "Organisations", href: "/solutions/organisations" },
      { label: "Institutions", href: "/solutions/institutions" },
      { label: "Startups", href: "/solutions/startups" },
      { label: "MSMEs & Others", href: "/solutions/msmes" },
    ],
  },
  {
    heading: "COMPANY",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Careers", href: "/careers" },
      { label: "Consulting", href: "/consulting" },
      { label: "Our Process", href: "/process" },
    ],
  },
  {
    heading: "RESOURCES",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Collaboration", href: "/collaboration" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

const socials = [
  { icon: <LinkedinIcon />, href: "https://www.linkedin.com/company/rebellion/", label: "LinkedIn" },
  { icon: <XIcon />, href: "https://x.com/Rebellion", label: "X" },
  { icon: <InstaIcon />, href: "https://www.instagram.com/rebellion/", label: "Instagram" },
];

export default function Footer() {
  const pathname = usePathname();
  const isConsultingPage = pathname === "/consulting";
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // Only hide after client hydration to prevent server/client mismatch
  if (mounted && pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className={isConsultingPage ? "bg-black border-t border-white/10" : "bg-white border-t border-gray-100"}>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-0.5 mb-3">
              <img
                src={isConsultingPage ? "/rebellion-logo-dark.png" : "/rebellion-logo.png"}
                alt="Rebellion"
                className="h-[30px] w-auto object-contain"
              />
            </Link>
            <p className={`text-sm font-semibold mb-2 mt-2 ${isConsultingPage ? 'text-white/70' : 'text-gray-700'}`}>Deep Tech. For Humanity.</p>



            {/* Socials */}
            <div className="flex gap-2 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                    isConsultingPage 
                      ? 'border-white/20 text-white/60 hover:text-white hover:border-accent hover:bg-white/10' 
                      : 'border-gray-200 text-gray-500 hover:text-accent hover:border-accent'
                  }`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.heading}>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-4 ${isConsultingPage ? 'text-white/40' : 'text-gray-500'}`}>
                {col.heading}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`text-sm transition-colors ${isConsultingPage ? 'text-white/60 hover:text-white' : 'text-gray-600 hover:text-accent'}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={`border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${isConsultingPage ? 'border-white/10 text-white/40' : 'border-gray-100 text-gray-500'}`}>
          <p>© 2026 Rebellion. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className={`transition-colors ${isConsultingPage ? 'hover:text-white' : 'hover:text-accent'}`}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={`transition-colors ${isConsultingPage ? 'hover:text-white' : 'hover:text-accent'}`}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
