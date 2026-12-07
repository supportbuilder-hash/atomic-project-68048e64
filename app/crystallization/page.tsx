"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUp, ArrowDown, ChevronDown, Sparkles, Check, Info, AlertTriangle } from 'lucide-react';
import { useTranslations } from "next-intl";
import Reveal from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

type IntroPoint = { title: string; description: string };
type ComparisonRow = { dimension: string; evaporation: string; cooling: string; highlight: boolean };
type ComparisonHeaders = { dimension: string; evaporation: string; cooling: string };
type ExampleItem = { title: string; method: string; description: string; image: string };
type PracticeItem = { question: string; steps: string[]; answer: string };

const CRYSTAL_DELAYS = [0, 0.3, 0.6, 0.9, 1.2, 1.5];

function EvaporationDemo() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative mx-auto h-72 w-48">
      <div className="absolute -top-7 inset-x-0 flex justify-center gap-4">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="text-muted-foreground"
            initial={{ opacity: 0, y: 0 }}
            animate={
              reduceMotion
                ? { opacity: 0.6, y: -12 }
                : { opacity: [0, 1, 0], y: [0, -16, -32] }
            }
            transition={
              reduceMotion
                ? undefined
                : { duration: 2.2, repeat: Infinity, delay: i * 0.5, ease: "easeOut" }
            }
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        ))}
      </div>
      <div className="relative h-full w-full overflow-hidden rounded-b-3xl rounded-t-lg border-2 border-border bg-card shadow-glow">
        <motion.div
          className="absolute inset-x-0 bottom-0 bg-primary/25"
          initial={{ height: "82%" }}
          animate={
            reduceMotion
              ? { height: "40%" }
              : { height: ["82%", "82%", "34%", "34%", "82%"] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 7, repeat: Infinity, ease: "easeInOut", times: [0, 0.15, 0.6, 0.75, 1] }
          }
        />
        <div className="absolute inset-x-0 bottom-0 flex h-full flex-wrap items-end justify-center gap-1.5 p-3">
          {CRYSTAL_DELAYS.map((delay, i) => (
            <motion.span
              key={i}
              className="h-3 w-3 rounded-sm bg-primary"
              initial={{ opacity: 0, scale: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: [0, 0, 1, 1, 0], scale: [0, 0, 1, 1, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 7, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.4, 0.6, 0.9, 1] }
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CoolingDemo() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="relative mx-auto flex h-72 w-48 items-end gap-4">
      <div className="relative h-full w-5 overflow-hidden rounded-full border-2 border-border bg-card">
        <motion.div
          className="absolute inset-x-0 bottom-0 bg-accent"
          initial={{ height: "90%" }}
          animate={
            reduceMotion
              ? { height: "30%" }
              : { height: ["90%", "90%", "25%", "25%", "90%"] }
          }
          transition={
            reduceMotion
              ? undefined
              : { duration: 7, repeat: Infinity, ease: "easeInOut", times: [0, 0.15, 0.6, 0.75, 1] }
          }
        />
        <ArrowDown className="absolute -bottom-6 left-1/2 h-4 w-4 -translate-x-1/2 text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="relative h-full flex-1 overflow-hidden rounded-b-3xl rounded-t-lg border-2 border-border bg-card shadow-glow">
        <div className="absolute inset-x-0 bottom-0 h-[78%] bg-accent/20" />
        <div className="absolute inset-x-0 bottom-0 flex h-full flex-wrap items-end justify-center gap-1.5 p-3">
          {CRYSTAL_DELAYS.map((delay, i) => (
            <motion.span
              key={i}
              className="h-3 w-3 rounded-sm bg-accent"
              initial={{ opacity: 0, scale: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: [0, 0, 1, 1, 0], scale: [0, 0, 1, 1, 0] }
              }
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 7, repeat: Infinity, ease: "easeInOut", delay, times: [0, 0.4, 0.6, 0.9, 1] }
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CrystallizationPage() {
  const t = useTranslations();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const points = (
    Array.isArray(t.raw("crystallization.intro.points")) ? t.raw("crystallization.intro.points") : []
  ) as IntroPoint[];

  const evaporationSteps = (
    Array.isArray(t.raw("crystallization.evaporation.steps")) ? t.raw("crystallization.evaporation.steps") : []
  ) as string[];

  const coolingSteps = (
    Array.isArray(t.raw("crystallization.cooling.steps")) ? t.raw("crystallization.cooling.steps") : []
  ) as string[];

  const headersRaw = t.raw("crystallization.comparison.headers");
  const headers: ComparisonHeaders =
    headersRaw && typeof headersRaw === "object"
      ? (headersRaw as ComparisonHeaders)
      : { dimension: "", evaporation: "", cooling: "" };

  const rows = (
    Array.isArray(t.raw("crystallization.comparison.rows")) ? t.raw("crystallization.comparison.rows") : []
  ) as ComparisonRow[];

  const examples = (
    Array.isArray(t.raw("crystallization.examples.items")) ? t.raw("crystallization.examples.items") : []
  ) as ExampleItem[];

  const practiceItems = (
    Array.isArray(t.raw("crystallization.practice.items")) ? t.raw("crystallization.practice.items") : []
  ) as PracticeItem[];

  const container: Variants = staggerContainer;
  const item: Variants = fadeInUp;

  return (
    <main className="bg-background text-foreground">
      {/* crystallization-intro */}
      <Reveal>
        <section
          id="crystallization-intro"
          className="relative overflow-hidden bg-mesh px-4 py-24 md:py-32"
        >
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-sm font-medium text-muted-foreground">
              {t("crystallization.intro.eyebrow")}
            </span>
            <h1 className="text-balance font-display text-4xl font-bold tracking-tight md:text-6xl">
              <span className="text-gradient">{t("crystallization.intro.title")}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
              {t("crystallization.intro.subtitle")}
            </p>
            <p className="mt-6 max-w-3xl text-pretty leading-relaxed text-foreground/80">
              {t("crystallization.intro.description")}
            </p>
          </div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-3"
          >
            {points.map((point, i) => (
              <motion.div
                key={i}
                variants={item}
                className="surface-elevated rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 motion-reduce:transition-none"
              >
                <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-semibold">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </Reveal>

      {/* evaporation-animation & cooling-animation */}
      <Reveal>
        <div className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
              {t("crystallization.demoHeading.title")}
            </h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              {t("crystallization.demoHeading.subtitle")}
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-10 md:grid-cols-2">
            <section
              id="evaporation-animation"
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center"
            >
              <h3 className="font-display text-xl font-semibold">{t("crystallization.evaporation.title")}</h3>
              <p className="mt-1 text-sm font-medium text-primary">{t("crystallization.evaporation.subtitle")}</p>
              <div className="mt-8">
                <EvaporationDemo />
              </div>
              <p className="mt-8 text-pretty leading-relaxed text-muted-foreground">
                {t("crystallization.evaporation.description")}
              </p>
              <ol className="mt-6 w-full space-y-2 text-left text-sm text-foreground/80">
                {evaporationSteps.map((step, i) => (
                  <li key={i} className="rounded-lg border border-border bg-background/60 px-3 py-2">
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-primary/10 p-3 text-left text-sm text-foreground/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{t("crystallization.evaporation.note")}</span>
              </div>
            </section>

            <section
              id="cooling-animation"
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-8 text-center"
            >
              <h3 className="font-display text-xl font-semibold">{t("crystallization.cooling.title")}</h3>
              <p className="mt-1 text-sm font-medium text-accent">{t("crystallization.cooling.subtitle")}</p>
              <div className="mt-8">
                <CoolingDemo />
              </div>
              <p className="mt-8 text-pretty leading-relaxed text-muted-foreground">
                {t("crystallization.cooling.description")}
              </p>
              <ol className="mt-6 w-full space-y-2 text-left text-sm text-foreground/80">
                {coolingSteps.map((step, i) => (
                  <li key={i} className="rounded-lg border border-border bg-background/60 px-3 py-2">
                    {step}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex items-start gap-2 rounded-xl bg-accent/10 p-3 text-left text-sm text-foreground/80">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{t("crystallization.cooling.note")}</span>
              </div>
            </section>
          </div>
        </div>
      </Reveal>

      {/* comparison */}
      <Reveal>
        <section id="comparison" className="bg-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="text-center">
              <span className="text-sm font-medium text-muted-foreground">{t("crystallization.comparison.eyebrow")}</span>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
                {t("crystallization.comparison.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("crystallization.comparison.subtitle")}</p>
            </div>

            <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-muted/60">
                    <th className="px-5 py-4 font-semibold">{headers.dimension}</th>
                    <th className="px-5 py-4 font-semibold text-primary">{headers.evaporation}</th>
                    <th className="px-5 py-4 font-semibold text-accent">{headers.cooling}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={i}
                      className={cn(
                        "border-t border-border",
                        row.highlight ? "bg-primary/5" : i % 2 === 0 ? "bg-background/40" : "bg-card"
                      )}
                    >
                      <td className="px-5 py-4 font-medium">
                        <span className="inline-flex items-center gap-2">
                          {row.highlight && <AlertTriangle className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                          {row.dimension}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-foreground/80">{row.evaporation}</td>
                      <td className="px-5 py-4 text-foreground/80">{row.cooling}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <AlertTriangle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              {t("crystallization.comparison.legend")}
            </p>
          </div>
        </section>
      </Reveal>

      {/* real-world-examples */}
      <Reveal>
        <section id="real-world-examples" className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-medium text-muted-foreground">{t("crystallization.examples.eyebrow")}</span>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
                {t("crystallization.examples.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("crystallization.examples.subtitle")}</p>
            </div>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-12 grid gap-6 sm:grid-cols-2"
            >
              {examples.map((ex, i) => (
                <motion.article
                  key={i}
                  variants={item}
                  className="surface-elevated overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 motion-reduce:transition-none"
                >
                  <div className="relative h-48 w-full">
                    <Image src={ex.image} alt={ex.title} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
                        ex.method === t("crystallization.evaporation.title")
                          ? "bg-primary/10 text-primary"
                          : "bg-accent/10 text-accent"
                      )}
                    >
                      {ex.method}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold">{ex.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ex.description}</p>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* practice-problems */}
      <Reveal>
        <section id="practice-problems" className="bg-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <span className="text-sm font-medium text-muted-foreground">{t("crystallization.practice.eyebrow")}</span>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight md:text-4xl">
                {t("crystallization.practice.title")}
              </h2>
              <p className="mt-4 text-pretty text-muted-foreground">{t("crystallization.practice.subtitle")}</p>
            </div>

            <div className="mt-10 space-y-4">
              {practiceItems.map((p, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`practice-panel-${i}`}
                      className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="text-sm font-medium leading-relaxed md:text-base">
                        <span className="mr-2 text-primary">Q{i + 1}.</span>
                        {p.question}
                      </span>
                      <ChevronDown
                        className={cn("mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform", isOpen && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <motion.div
                        id={`practice-panel-${i}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="space-y-3 border-t border-border px-6 py-5"
                      >
                        <ol className="space-y-2 text-sm leading-relaxed text-foreground/80">
                          {p.steps.map((step, si) => (
                            <li key={si} className="flex gap-2">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="rounded-xl bg-primary/10 p-4 text-sm font-medium leading-relaxed text-foreground/90">
                          {p.answer}
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}