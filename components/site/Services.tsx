"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { services } from "@/lib/site-content";
import { EASE, Lines, Reveal } from "./ui";

type IconKind = (typeof services)[number]["icon"];

// Line icons drawn stroke by stroke when the card scrolls into view.
function Icon({ kind }: { kind: IconKind }) {
  const draw = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
  };
  const t = (i: number) => ({ duration: 1.4, ease: EASE, delay: 0.2 + i * 0.12 });
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;

  if (kind === "orbit")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        {[[38, 38], [82, 38], [38, 82], [82, 82]].map(([x, y], i) => (
          <motion.circle key={i} cx={x} cy={y} r={18} {...draw} transition={t(i)} />
        ))}
        <motion.circle cx={60} cy={60} r={33} {...draw} transition={t(4)} />
        <motion.path d="M34 34 L86 86 M86 34 L34 86" {...draw} transition={t(5)} />
      </svg>
    );
  if (kind === "stack")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        {[0, 1, 2, 3].map((i) => {
          const o = i * 8;
          return (
            <motion.path
              key={i}
              d={`M${22 + o} ${18 + o / 2} h10 v${84 - o} h-10 Z M${98 - o} ${18 + o / 2} h-10 v${84 - o} h10 Z`}
              {...draw}
              transition={t(i)}
            />
          );
        })}
        <motion.rect x={50} y={48} width={20} height={24} {...draw} transition={t(4)} />
        <motion.path d="M54 60 h12" {...draw} transition={t(5)} />
      </svg>
    );
  if (kind === "blocks")
    return (
      <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
        <motion.path d="M14 100 H106" {...draw} transition={t(0)} />
        <motion.path d="M48 100 V26 H72 V100 M60 26 V100" {...draw} transition={t(1)} />
        <motion.path d="M30 100 V54 H48 M36 54 V100 M42 54 V100" {...draw} transition={t(2)} />
        <motion.path d="M90 100 V54 H72 M84 54 V100 M78 54 V100" {...draw} transition={t(3)} />
        <motion.path d="M20 100 V70 H30 M100 100 V70 H90" {...draw} transition={t(4)} />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden {...common}>
      <motion.path d="M60 18 V102 M18 60 H102" {...draw} transition={t(0)} />
      <motion.path
        d="M26 56v8 M34 56v8 M42 56v8 M50 56v8 M70 56v8 M78 56v8 M86 56v8 M94 56v8 M56 26h8 M56 36h8 M56 46h8 M56 74h8 M56 84h8 M56 94h8"
        {...draw}
        transition={t(1)}
      />
      {[[36, 34], [86, 40], [40, 82], [90, 88]].map(([x, y], i) => (
        <motion.circle key={i} cx={x} cy={y} r={5} {...draw} transition={t(2 + i)} />
      ))}
    </svg>
  );
}

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" aria-labelledby="services-title" className="relative scroll-mt-4 bg-char">
      {/* Paper sheet whose top edge steps down, as in the reference */}
      <div className="relative bg-paper [clip-path:polygon(0_0,34%_0,37%_44px,100%_44px,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,34%_0,37%_56px,100%_56px,100%_100%,0_100%)]">
        <div className="grid lg:grid-cols-[37.5%_1fr]">
          {/* Left column */}
          <div className="relative flex flex-col border-char/15 px-5 pb-10 pt-20 md:px-8 lg:border-r lg:pt-32">
            <Lines
              id="services-title"
              lines={["Built to support", "every stage of", "your product."]}
              className="display text-[clamp(30px,3.3vw,58px)] text-char"
            />
            <Reveal className="mt-10 lg:absolute lg:left-8 lg:right-8 lg:top-1/2 lg:mt-0 lg:pt-6" delay={0.2}>
              <p className="max-w-[320px] text-[11.5px] leading-[1.65] text-char">
                End-to-end technology services, from discovery and research to launch and long-term support.
              </p>
            </Reveal>
          </div>

          {/* Cards */}
          <ul className="relative grid gap-2 px-4 pb-6 pt-2 sm:grid-cols-2 md:px-6 lg:pb-8 lg:pt-20">
            <span aria-hidden className="pointer-events-none absolute -left-[60vw] right-0 top-1/2 hidden h-px bg-char/15 lg:block" />
            {services.map((s, i) => {
              const on = active === i;
              const tone = on ? "bg-rb text-white" : "bg-char text-white";
              return (
                <motion.li
                  key={s.id}
                  className="relative flex flex-col gap-1.5"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: (i % 2) * 0.1 }}
                >
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`cut group relative flex aspect-[0.86] flex-col p-5 text-left transition-colors duration-500 md:p-6 ${tone}`}
                  >
                    <span aria-hidden className="blueprint absolute inset-x-5 bottom-5 top-[22%] opacity-70" />
                    <span className="flex items-start justify-between gap-4">
                      <span className="display max-w-[12ch] text-[15px] leading-[1.05] md:text-[17px]">{s.title}</span>
                      <span className="label text-white/40">{String(i + 1).padStart(3, "0")}</span>
                    </span>
                    <span className="relative m-auto transition-transform duration-700 ease-expo group-hover:scale-110">
                      <Icon kind={s.icon} />
                    </span>
                  </button>
                  <p className={`cut px-5 py-4 text-[10.5px] leading-[1.6] transition-colors duration-500 [--c:12px] md:px-6 ${tone}`}>
                    {s.body}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
