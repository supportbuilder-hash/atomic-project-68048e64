"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Sparkles, Activity, Square, ArrowUpDown, AlertCircle, Info, FileText, ChevronDown, Star, ArrowRight } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type PainPoint = { title: string; description: string };
type ModuleItem = { title: string; description: string; tag: string };
type ExamItem = { topic: string; level: number; question: string; analysis: string };
type StatItem = { value: string; label: string };

const MODULE_HREFS = [
  "/solution-essence",
  "/solubility-curve",
  "/crystallization",
  "/concentration-calculation",
];
const MODULE_ICONS = [Sparkles, Activity, Square, ArrowUpDown];
const PAIN_ICONS = [AlertCircle, Activity, Square, Info];

const PARTICLE_COUNT = 14;
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
  const angle = (i / PARTICLE_COUNT) * Math.PI * 2;
  const radius = 34 + (i % 3) * 6;
  return {
    id: i,
    clusterX: 50 + Math.cos(angle) * 5,
    clusterY: 50 + Math.sin(angle) * 5,
    scatterX: 50 + Math.cos(angle) * radius,
    scatterY: 50 + Math.sin(angle) * radius * 0.78,
  };
});

const WATER_DOTS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2;
  const radius = 12 + (i % 4) * 16;
  return {
    id: i,
    x: 50 + Math.cos(angle * 1.7) * radius,
    y: 50 + Math.sin(angle * 1.3) * radius,
  };
});

function QuestionCard({
  item,
  isOpen,
  onToggle,
  difficultyLabel,
}: {
  item: ExamItem;
  isOpen: boolean;
  onToggle: () => void;
  difficultyLabel: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card surface-elevated transition duration-300">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {item.topic}
            </span>
            <div className="flex items-center gap-1" aria-label={difficultyLabel}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < item.level ? "fill-primary text-primary" : "text-muted-foreground/30"
                  )}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          <p className="mt-3 text-base font-medium leading-relaxed text-foreground text-pretty">
            {item.question}
          </p>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-6 pb-6 pt-4">
              <p className="text-sm leading-relaxed text-muted-foreground">{item.analysis}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  const t = useTranslations();
  const [openExam, setOpenExam] = useState<number | null>(0);
  const [openPredict, setOpenPredict] = useState<number | null>(null);
  const [dissolved, setDissolved] = useState(false);

  const painPoints = (
    Array.isArray(t.raw("home.painPoints.items")) ? t.raw("home.painPoints.items") : []
  ) as PainPoint[];
  const modules = (
    Array.isArray(t.raw("home.modules.items")) ? t.raw("home.modules.items") : []
  ) as ModuleItem[];
  const exam2026 = (
    Array.isArray(t.raw("home.exam2026.items")) ? t.raw("home.exam2026.items") : []
  ) as ExamItem[];
  const predict2027 = (
    Array.isArray(t.raw("home.predict2027.items")) ? t.raw("home.predict2027.items") : []
  ) as ExamItem[];
  const stats = (
    Array.isArray(t.raw("home.stats.items")) ? t.raw("home.stats.items") : []
  ) as StatItem[];

  return (
    <main className="bg-background">
      {/* HERO */}
      <Reveal>
        <section id="hero" className="relative overflow-hidden bg-mesh">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-2 lg:px-8">
            <div>
              <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-primary">
                {t("home.hero.eyebrow")}
              </span>
              <h1 className="mt-6 text-balance text-4xl font-display font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
                {t("home.hero.titlePrefix")}
                <span className="text-gradient">{t("home.hero.titleHighlight")}</span>
                {t("home.hero.titleSuffix")}
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/70">
                {t("home.hero.subtitle")}
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/solution-essence"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#exam-2026"
                  className="inline-flex items-center gap-2 rounded-lg glass px-6 py-3 text-sm font-semibold text-foreground transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {t("home.hero.secondaryCta")}
                </Link>
              </div>
            </div>
            <div className="glass-strong rounded-2xl p-3 shadow-glow">
              <img
                src="https://picsum.photos/seed/0b4da4812b25/800/600"
                alt={t("home.hero.imageAlt")}
                className="h-72 w-full rounded-xl object-cover sm:h-96"
                loading="lazy"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* PAIN POINTS */}
      <Reveal>
        <section id="why" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.painPoints.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                {t("home.painPoints.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.painPoints.subtitle")}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {painPoints.map((p, i) => {
                const Icon = PAIN_ICONS[i] ?? Info;
                return (
                  <div
                    key={i}
                    className="flex gap-4 rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-glow surface-elevated"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-display font-semibold text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {p.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* MODULES */}
      <Reveal>
        <section id="modules" className="bg-secondary/30 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.modules.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                {t("home.modules.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.modules.subtitle")}
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {modules.map((m, i) => {
                const Icon = MODULE_ICONS[i] ?? Sparkles;
                const href = MODULE_HREFS[i] ?? "/solution-essence";
                const isFeatured = i === 0;
                return (
                  <Link
                    key={m.title}
                    href={href}
                    className={cn(
                      "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:shadow-glow surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isFeatured && "sm:col-span-2"
                    )}
                  >
                    {isFeatured && (
                      <div className="mb-5 overflow-hidden rounded-xl">
                        <img
                          src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4b45979848e44879988136eff6ef7799.jpg"
                          alt={t("home.modules.thumbnailAlt")}
                          className="h-40 w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-lg font-display font-semibold text-foreground">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {m.description}
                    </p>
                    <span className="mt-4 w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground/70">
                      {m.tag}
                    </span>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      {t("home.modules.enter")}
                      <ArrowRight
                        className="h-4 w-4 transition duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ESSENCE ANIMATION TEASER */}
      <Reveal>
        <section id="essence-demo" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("home.essenceDemo.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                {t("home.essenceDemo.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.essenceDemo.subtitle")}
              </p>
              <button
                type="button"
                onClick={() => setDissolved((v) => !v)}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
              >
                {t("home.essenceDemo.toggleButton")}
              </button>
              <p className="mt-4 text-sm font-medium text-foreground/70">
                {dissolved ? t("home.essenceDemo.captionDissolved") : t("home.essenceDemo.captionClustered")}
              </p>
            </div>
            <div className="glass rounded-2xl p-4 shadow-glow">
              <div className="relative h-72 w-full overflow-hidden rounded-xl bg-accent/10 sm:h-80">
                {WATER_DOTS.map((d) => (
                  <span
                    key={d.id}
                    className="absolute h-1.5 w-1.5 rounded-full bg-accent/40"
                    style={{ left: `${d.x}%`, top: `${d.y}%`, transform: "translate(-50%, -50%)" }}
                    aria-hidden="true"
                  />
                ))}
                {PARTICLES.map((p) => (
                  <motion.span
                    key={p.id}
                    className="absolute h-3 w-3 rounded-sm bg-primary shadow-glow"
                    initial={false}
                    animate={{
                      left: `${dissolved ? p.scatterX : p.clusterX}%`,
                      top: `${dissolved ? p.scatterY : p.clusterY}%`,
                      opacity: dissolved ? 0.85 : 1,
                    }}
                    transition={{ duration: 1.1, ease: "easeInOut", delay: p.id * 0.03 }}
                    style={{ transform: "translate(-50%, -50%)" }}
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2026 EXAM QUESTIONS */}
      <Reveal>
        <section id="exam-2026" className="bg-secondary/30 py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                {t("home.exam2026.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                {t("home.exam2026.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.exam2026.subtitle")}
              </p>
            </div>
            <div className="mt-10 space-y-4">
              {exam2026.map((item, i) => (
                <QuestionCard
                  key={i}
                  item={item}
                  isOpen={openExam === i}
                  onToggle={() => setOpenExam(openExam === i ? null : i)}
                  difficultyLabel={t("home.exam2026.difficultyLabel", { level: item.level })}
                />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 2027 PREDICTED QUESTIONS */}
      <Reveal>
        <section id="predict-2027" className="py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
                <Activity className="h-4 w-4" aria-hidden="true" />
                {t("home.predict2027.eyebrow")}
              </span>
              <h2 className="mt-4 text-balance text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                {t("home.predict2027.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
                {t("home.predict2027.subtitle")}
              </p>
            </div>
            <div className="mt-10 space-y-4">
              {predict2027.map((item, i) => (
                <QuestionCard
                  key={i}
                  item={item}
                  isOpen={openPredict === i}
                  onToggle={() => setOpenPredict(openPredict === i ? null : i)}
                  difficultyLabel={t("home.predict2027.difficultyLabel", { level: item.level })}
                />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* STATS */}
      <Reveal>
        <section className="bg-gradient-brand py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-balance text-2xl font-display font-bold tracking-tight text-primary-foreground sm:text-3xl">
                {t("home.stats.title")}
              </h2>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl font-display font-bold text-primary-foreground sm:text-4xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm text-primary-foreground/80">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FINAL CTA */}
      <Reveal>
        <section id="start" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl">
              <img
                src="https://picsum.photos/seed/6278ebaf522d/800/600"
                alt={t("home.finalCta.imageAlt")}
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/80 to-foreground/40" />
              <div className="relative px-6 py-20 text-center sm:px-12 md:py-28">
                <h2 className="mx-auto max-w-2xl text-balance text-3xl font-display font-bold tracking-tight text-background sm:text-4xl">
                  {t("home.finalCta.title")}
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-background/80">
                  {t("home.finalCta.subtitle")}
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/solution-essence"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    {t("home.finalCta.primaryCta")}
                  </Link>
                  <Link
                    href="/concentration-calculation"
                    className="inline-flex items-center gap-2 rounded-lg border border-background/40 px-6 py-3 text-sm font-semibold text-background transition duration-300 hover:-translate-y-0.5 hover:bg-background/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                  >
                    {t("home.finalCta.secondaryCta")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}