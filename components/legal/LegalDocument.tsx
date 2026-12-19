import React from "react";
import Link from "next/link";

export interface LegalSection {
  heading: string;
  body: React.ReactNode;
}

// Shared styling primitives so both legal pages read consistently
// (the project has no @tailwindcss/typography, so prose is styled explicitly).
export function LegalP({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[13px] text-char/80 leading-[1.7] mb-4">{children}</p>
  );
}

export function LegalList({ children }: { children: React.ReactNode }) {
  return (
    <ul className="list-disc pl-5 text-[13px] text-char/80 leading-[1.7] mb-4 space-y-2">
      {children}
    </ul>
  );
}

export default function LegalDocument({
  title,
  lastUpdated,
  intro,
  sections,
}: {
  title: string;
  lastUpdated: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="relative min-h-screen bg-paper pb-40 pt-32 text-char">
      <div className="max-w-3xl px-5 md:px-8 lg:ml-[37.5%]">
        <Link href="/" aria-label="Rebellion home" className="absolute left-5 top-6 md:left-8 md:top-8">
          <span className="logo-name w-[140px] text-rb" />
        </Link>
        <p className="label text-rb mb-4">
          Legal
        </p>
        <h1 className="display text-[clamp(34px,4vw,60px)] mb-4">
          {title}
        </h1>
        <p className="text-[12px] text-char/55 mb-10 pb-10 border-b border-char/15">
          Last updated: {lastUpdated}
        </p>

        <div className="mb-10">{intro}</div>

        <div className="flex flex-col gap-9">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="display text-[19px] mb-3">
                {section.heading}
              </h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
