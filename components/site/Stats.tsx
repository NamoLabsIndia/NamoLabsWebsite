"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site-content";
import { EASE, Lines, Reveal } from "./ui";

function CountUp({ to, digits }: { to: number; digits: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const ctl = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (n) => setV(Math.round(n)) });
    return () => ctl.stop();
  }, [inView, to, reduce]);
  return (
    <span ref={ref} aria-label={String(to)}>
      <span aria-hidden>{String(v).padStart(digits, "0")}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-labelledby="stats-title" className="relative bg-char px-4 py-4 md:px-8 md:py-8">
      <div className="grid gap-3 lg:grid-cols-2 lg:gap-8">
        <ul className="grid grid-cols-2 gap-2">
          {stats.map((s, i) => (
            <motion.li
              key={s.label}
              className="cut flex aspect-[1.32] flex-col justify-between bg-rb p-5 text-white transition-colors duration-500 hover:bg-white hover:text-char md:p-8"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
            >
              <span className="display text-[clamp(30px,4vw,56px)] tabular-nums">
                {"text" in s ? s.text : <CountUp to={s.value!} digits={s.digits!} />}
              </span>
              <span className="text-[10.5px] md:text-[11px]">{s.label}</span>
            </motion.li>
          ))}
        </ul>

        <Reveal className="cut-br flex min-h-[320px] flex-col justify-between bg-concrete p-6 text-char [--c:56px] md:p-8 md:[--c:96px]">
          <Lines
            id="stats-title"
            lines={["Technology expertise", "backed by research."]}
            className="display text-[clamp(28px,3.3vw,60px)]"
          />
          <p className="mt-10 max-w-[440px] text-[11.5px] leading-[1.65]">
            Rebellion works with businesses, institutions and communities to build technology that meets high
            standards of security, reliability and care, and we build our own products on the same foundations.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
