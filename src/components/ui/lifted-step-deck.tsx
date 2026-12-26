import "@fontsource/albert-sans/500.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";

import { useState, type ComponentType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Activity,
  Clock4,
  Receipt,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const IMAGEMASK =
  "radial-gradient(74% 70% at 50% 46%, #000 30%, rgba(0,0,0,0.35) 72%, transparent 100%)";

const LATTICE = {
  backgroundImage:
    "linear-gradient(to right, rgba(212,175,55,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.14) 1px, transparent 1px)",
  backgroundSize: "34px 34px",
  maskImage: "radial-gradient(70% 60% at 50% 55%, #000 30%, transparent 100%)",
  WebkitMaskImage:
    "radial-gradient(70% 60% at 50% 55%, #000 30%, transparent 100%)",
} as const;

export type Step = {
  number: string;
  title: string;
  category?: string;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  image: string;
  alt: string;
  text: string;
  technologies?: string[];
  url?: string;
  ctaLabel?: string;
};

export interface LiftedStepDeckProps {
  id?: string;
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  steps?: Step[];
}

const DEFAULT_STEPS: Step[] = [
  {
    number: "01.",
    title: "Read the grid",
    Icon: Activity,
    image:
      "https://cdn.21st.dev/assets/mirror/07/07a4abafd8422e4b2b70b2a68cd8cc511d8db2dd11d082f94252a4fa3e369646.webp",
    alt: "Threads of light drawn around someone working in the dark",
    text: "Half hourly prices for your postcode, two years back and thirty six hours forward. Your meter tells us what the building did with them.",
  },
  {
    number: "02.",
    title: "Shift the load",
    Icon: Clock4,
    image:
      "https://cdn.21st.dev/assets/mirror/04/04d32c507d5690ddddfbe713301a973792bcffeafd97f8f79a72f8f16cf75ad3.webp",
    alt: "Light running along the surface of clear water",
    text: "Compressors, kilns and heat pumps move their duty cycle by up to four hours. Nothing in the building changes temperature, so nobody in it notices.",
  },
  {
    number: "03.",
    title: "Bank the gap",
    Icon: Receipt,
    image:
      "https://cdn.21st.dev/assets/mirror/8b/8be91b64aa8638f188581fa5897b0045bb80d6adfa9ae0d5a2c6d215ef76fe26.webp",
    alt: "Late sun laying long shadows across an open meadow",
    text: "The difference between the hour you would have bought and the hour we bought lands as a credit, not as a discount on some later bill.",
  },
  {
    number: "04.",
    title: "Prove the saving",
    Icon: ShieldCheck,
    image:
      "https://cdn.21st.dev/assets/mirror/4f/4fb8102f91fb39cf761e1c010c803b3f61f88650f5715fdf6dfa2da4612651cf.webp",
    alt: "A figure reading a laptop on a hillside in low evening haze",
    text: "Every shifted cycle carries a timestamp, a price and a kilowatt hour. Your auditor reads the same file we do.",
  },
];

export function LiftedStepDeck({
  id,
  eyebrow = "Curated Portfolio",
  titleLine1 = "FEATURED",
  titleLine2 = "PROJECTS",
  subtitle = "Live web platforms, AI assistants, and enterprise digital solutions crafted with modern code, precision design, and robust deployment.",
  steps = DEFAULT_STEPS,
}: LiftedStepDeckProps) {
  const reduce = useReducedMotion();
  const reduced = !!reduce;
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section
      id={id}
      className="relative w-full bg-[#0a0a0c] px-4 py-24 sm:px-6 md:px-10 md:py-28 overflow-x-clip"
      style={{ fontFamily: "'Manrope', 'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Ambient cinematic gold lighting */}
      <div className="ambient-glow-gold top-1/3 left-0" />
      <div className="ambient-glow-amber bottom-0 right-10" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#101010] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]"
              style={{ fontFamily: "'IBM Plex Mono', 'Space Grotesk', monospace" }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease }}
            >
              <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
              {eyebrow}
            </motion.span>

            <h2
              className="mt-5 font-display text-[36px] font-bold leading-[1.04] tracking-[-0.03em] text-white md:text-[54px]"
              style={{ fontFamily: "'Albert Sans', 'Syne', sans-serif" }}
            >
              <motion.span
                className="relative inline-block"
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease, delay: reduced ? 0 : 0.08 }}
              >
                <motion.span
                  aria-hidden
                  className="absolute inset-x-[-0.12em] inset-y-[0.08em] rounded-[6px] bg-[#D4AF37]/15"
                  style={{ transformOrigin: "left" }}
                  initial={reduced ? { opacity: 0 } : { scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease, delay: reduced ? 0 : 0.34 }}
                />
                <span className="relative">{titleLine1}</span>
              </motion.span>
              <motion.span
                className="block gold-gradient-text"
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease, delay: reduced ? 0 : 0.16 }}
              >
                {titleLine2}
              </motion.span>
            </h2>
          </div>

          <div className="max-w-md">
            <motion.p
              className="text-[15px] leading-relaxed text-[#A0A0A0]"
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease, delay: reduced ? 0 : 0.12 }}
            >
              {subtitle}
            </motion.p>
            <motion.div
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#101014] px-4 py-2 font-mono text-xs text-[#F5DE7A]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease, delay: reduced ? 0 : 0.2 }}
            >
              <span>Hover or tap a card to inspect &amp; launch</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
            </motion.div>
          </div>
        </div>

        {/* Deck grid: extra top margin & row-gap give lifted cards space to rise upward */}
        <div className="mt-14 grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 md:mt-36 md:gap-y-36 lg:grid-cols-4">
          {steps.map((step, i) => (
            <StepCard
              key={step.number}
              step={step}
              reduced={reduced}
              awake={open === step.number}
              setOpen={setOpen}
              beat={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepCard({
  step,
  reduced,
  awake,
  setOpen,
  beat,
}: {
  step: Step;
  reduced: boolean;
  awake: boolean;
  setOpen: (v: string | null) => void;
  beat: number;
}) {
  const smooth = reduced ? "" : "transition-all duration-500 ease-out";

  return (
    <div className="relative h-[280px] md:h-[300px]">
      {/* Ruled lattice floor behind the standing card */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-[-8%] bottom-[-8%] top-[-140px] hidden md:block ${
          reduced ? "" : "transition-opacity duration-700 ease-out"
        } ${awake ? "opacity-100" : "opacity-0"}`}
        style={LATTICE}
      />

      <motion.article
        className={`absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-[18px] p-5 border ${smooth} ${
          awake
            ? "z-20 h-[280px] md:h-[455px] bg-[#181612] border-[#D4AF37]/60 shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
            : "z-0 h-[280px] md:h-[300px] bg-[#101014] border-white/10"
        }`}
        onMouseEnter={() => setOpen(step.number)}
        onMouseLeave={() => setOpen(null)}
        onClick={() => setOpen(awake ? null : step.number)}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.7,
          ease,
          delay: reduced ? 0 : 0.12 + (beat % 4) * 0.08,
        }}
      >
        {/* Resting big pale number */}
        <span
          className={`pointer-events-none absolute left-5 top-5 font-display text-[44px] font-normal leading-none tracking-[-0.04em] text-[#D4AF37]/20 md:text-[54px] ${
            reduced ? "" : "transition-opacity duration-300 ease-out"
          } ${awake ? "opacity-0" : "opacity-100"}`}
        >
          {step.number}
        </span>

        {/* Masked preview image revealed when lifted */}
        <div
          className={`relative w-full shrink-0 overflow-hidden ${smooth} ${
            awake ? "h-0 md:h-[152px]" : "h-0"
          }`}
        >
          <span
            className="absolute right-1.5 top-1.5 z-[1] rounded-full bg-[#050505]/85 border border-[#D4AF37]/40 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#F5DE7A]"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            {step.number}
          </span>
          <img
            src={step.image}
            alt={step.alt}
            className="h-full w-full object-cover"
            style={{ maskImage: IMAGEMASK, WebkitMaskImage: IMAGEMASK }}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>

        {/* Category + Icon row */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${
              reduced ? "" : "transition-colors duration-500 ease-out"
            } ${
              awake
                ? "bg-[#D4AF37] text-black"
                : "bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37]"
            }`}
          >
            <step.Icon className="h-4 w-4" strokeWidth={1.8} />
          </span>

          {step.category && (
            <span
              className="truncate rounded-md bg-white/[0.04] border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#F5DE7A]"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              {step.category}
            </span>
          )}
        </div>

        {/* Project Title */}
        <h3
          className={`mt-3 font-display font-bold leading-snug tracking-[-0.01em] text-white ${smooth} ${
            awake ? "text-[16px] md:text-[18px] text-[#F5DE7A]" : "text-[16px]"
          }`}
        >
          {step.title}
        </h3>

        {/* Description & Tech tags (expanded when lifted on desktop, concise on mobile) */}
        <div
          className={`overflow-hidden ${smooth} ${
            awake ? "max-h-56 opacity-100" : "max-h-0 opacity-0 md:max-h-0"
          }`}
        >
          <p className="mt-2 text-[12.5px] leading-relaxed text-zinc-300 line-clamp-3">
            {step.text}
          </p>

          {step.technologies && step.technologies.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {step.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-black/50 border border-white/10 px-2 py-0.5 text-[10px] text-zinc-300"
                  style={{ fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Always-accessible View Live Project link at foot */}
        {step.url && (
          <a
            href={step.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`mt-3 inline-flex items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
              awake
                ? "bg-gradient-to-r from-[#D4AF37] to-[#F5A623] text-black shadow-[0_0_20px_rgba(212,175,55,0.35)]"
                : "bg-[#16161b] border border-[#D4AF37]/30 text-white hover:border-[#D4AF37] hover:text-[#D4AF37]"
            }`}
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            <span>{step.ctaLabel ?? "View Live Project"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        )}
      </motion.article>
    </div>
  );
}

export default LiftedStepDeck;
