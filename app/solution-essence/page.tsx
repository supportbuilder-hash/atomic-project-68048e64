"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Sparkles, ChevronRight, ArrowRight, AlertTriangle, Check, X, Info } from 'lucide-react';
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface DefinitionItem {
  term: string;
  definition: string;
  example: string;
}

interface EssenceRow {
  macro: string;
  micro: string;
}

interface MistakeItem {
  title: string;
  description: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

type Substance = "sugar" | "salt";

interface ParticleDef {
  id: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  tone: "a" | "b";
}

const PARTICLE_COUNT = 12;

function buildParticles(substance: Substance): ParticleDef[] {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const startX = 40 + (i % 3) * 7;
    const startY = 8 + Math.floor(i / 3) * 6;
    const endX = 10 + ((i * 29) % 78);
    const endY = 22 + ((i * 41) % 64);
    const tone: "a" | "b" = substance === "salt" ? (i % 2 === 0 ? "a" : "b") : "a";
    return { id: i, startX, startY, endX, endY, tone };
  });
}

function ParticleDemo() {
  const t = useTranslations();
  const [substance, setSubstance] = useState<Substance>("sugar");
  const particles = useMemo(() => buildParticles(substance), [substance]);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="order-2 lg:order-1 space-y-5">
        <div role="group" aria-label={t("particle.title")} className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubstance("sugar")}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out",
              substance === "sugar"
                ? "bg-primary text-primary-foreground shadow-glow"
                : "border border-border bg-card text-foreground hover:bg-muted"
            )}
          >
            {t("particle.sugarLabel")}
          </button>
          <button
            type="button"
            onClick={() => setSubstance("salt")}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ease-out",
              substance === "salt"
                ? "bg-primary text-primary-foreground shadow-glow"
                : "border border-border bg-card text-foreground hover:bg-muted"
            )}
          >
            {t("particle.saltLabel")}
          </button>
        </div>
        <p className="leading-relaxed text-foreground/80">
          {substance === "sugar" ? t("particle.sugarDesc") : t("particle.saltDesc")}
        </p>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {substance === "sugar" ? (
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
              {t("particle.legendSugar")}
            </span>
          ) : (
            <>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
                {t("particle.legendNa")}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
                {t("particle.legendCl")}
              </span>
            </>
          )}
        </div>
        <p className="rounded-xl border border-border bg-muted p-4 text-sm leading-relaxed text-foreground/80">
          {t("particle.note")}
        </p>
      </div>

      <div className="order-1 lg:order-2">
        <div className="relative mx-auto h-72 w-full max-w-sm overflow-hidden rounded-b-[2rem] rounded-t-xl border-2 border-border bg-gradient-to-b from-primary/5 to-primary/15">
          <div className="absolute inset-x-0 top-7 h-px bg-border" aria-hidden="true" />
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className={cn(
                "absolute h-2.5 w-2.5 rounded-full",
                p.tone === "a" ? "bg-primary" : "bg-accent"
              )}
              style={{ left: `${p.startX}%`, top: `${p.startY}%` }}
              animate={{
                left: [`${p.startX}%`, `${p.endX}%`],
                top: [`${p.startY}%`, `${p.endY}%`],
              }}
              transition={{
                duration: 2.4 + (p.id % 3) * 0.3,
                delay: p.id * 0.12,
                repeat: Infinity,
                repeatType: "mirror",
                repeatDelay: 1,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PracticeQuiz() {
  const t = useTranslations();
  const rawQuestions = t.raw("quiz.questions");
  const questions: QuizQuestion[] = Array.isArray(rawQuestions) ? rawQuestions : [];
  const [selected, setSelected] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(selected).length;
  const correctCount = questions.reduce(
    (acc, q, i) => acc + (selected[i] === q.correctIndex ? 1 : 0),
    0
  );
  const allAnswered = questions.length > 0 && answeredCount === questions.length;

  const handleSelect = (qIndex: number, optionIndex: number) => {
    setSelected((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  return (
    <div className="space-y-8">
      {questions.map((q, qi) => {
        const pickedIndex = selected[qi];
        const hasAnswered = pickedIndex !== undefined;
        return (
          <div key={qi} className="rounded-2xl border border-border bg-card p-6 surface-elevated">
            <p className="font-semibold text-foreground">
              {qi + 1}. {q.question}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {q.options.map((option, oi) => {
                const isCorrect = oi === q.correctIndex;
                const isPicked = oi === pickedIndex;
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => handleSelect(qi, oi)}
                    aria-pressed={isPicked}
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-300 ease-out",
                      !hasAnswered && "border-border bg-background hover:bg-muted",
                      hasAnswered && isCorrect && "border-primary bg-primary/10 text-foreground",
                      hasAnswered && isPicked && !isCorrect && "border-accent bg-accent/10 text-foreground",
                      hasAnswered && !isCorrect && !isPicked && "border-border bg-background text-muted-foreground"
                    )}
                  >
                    {hasAnswered && isCorrect && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                    {hasAnswered && isPicked && !isCorrect && <X className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence>
              {hasAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-muted p-4 text-sm leading-relaxed text-foreground/80">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      {pickedIndex === q.correctIndex ? t("quiz.correctFeedback") : t("quiz.incorrectFeedback")}{" "}
                      {q.explanation}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-muted p-5">
        <p className="font-medium text-foreground">
          {allAnswered
            ? t("quiz.scoreLabel", { score: correctCount, total: questions.length })
            : t("quiz.progressLabel", { answered: answeredCount, total: questions.length })}
        </p>
        <button
          type="button"
          onClick={() => setSelected({})}
          className="rounded-full border border-border bg-card px-5 py-2 text-sm font-semibold text-foreground transition-all duration-300 ease-out hover:bg-background"
        >
          {t("quiz.resetLabel")}
        </button>
      </div>
    </div>
  );
}

export default function SolutionEssencePage() {
  const t = useTranslations();

  const definitionItems = t.raw("definitions.items");
  const definitions: DefinitionItem[] = Array.isArray(definitionItems) ? definitionItems : [];

  const essenceRowsRaw = t.raw("essence.rows");
  const essenceRows: EssenceRow[] = Array.isArray(essenceRowsRaw) ? essenceRowsRaw : [];

  const mistakesRaw = t.raw("mistakes.items");
  const mistakes: MistakeItem[] = Array.isArray(mistakesRaw) ? mistakesRaw : [];

  return (
    <main>
      {/* concept-intro */}
      <Reveal>
        <section id="concept-intro" className="bg-mesh px-6 py-24 md:py-32">
          <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center">
            <div className="flex shrink-0 flex-col items-center gap-4 motion-safe:animate-float">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary/15 ring-2 ring-primary/30">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
                  <div className="flex gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                    <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                  </div>
                </div>
                <Sparkles className="absolute -right-1 -top-1 h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <div className="glass rounded-2xl px-4 py-3 text-center text-sm font-medium text-foreground shadow-glow max-w-[12rem]">
                {t("hero.mascotLine")}
              </div>
            </div>
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {t("hero.eyebrow")}
              </span>
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                <span className="text-gradient">{t("hero.title")}</span>
              </h1>
              <p className="text-pretty text-lg leading-relaxed text-foreground/80 max-w-xl mx-auto lg:mx-0">
                {t("hero.subtitle")}
              </p>
              <a
                href="#particle-animation"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg"
              >
                {t("hero.ctaLabel")}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      {/* particle-animation */}
      <Reveal>
        <section id="particle-animation" className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("particle.eyebrow")}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("particle.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{t("particle.subtitle")}</p>
            </div>
            <ParticleDemo />
          </div>
        </section>
      </Reveal>

      {/* definitions */}
      <Reveal>
        <section id="definitions" className="bg-muted px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 max-w-2xl mx-auto text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("definitions.eyebrow")}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("definitions.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{t("definitions.subtitle")}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {definitions.map((item, i) => {
                const isResult = i === definitions.length - 1;
                return (
                  <div
                    key={i}
                    className={cn(
                      "rounded-2xl border p-6 transition-all duration-300 ease-out hover:-translate-y-1",
                      isResult
                        ? "border-primary/30 bg-primary text-primary-foreground shadow-glow md:scale-105"
                        : "border-border bg-card text-card-foreground surface-elevated"
                    )}
                  >
                    <h3 className={cn("text-xl font-bold", isResult ? "text-primary-foreground" : "text-foreground")}>
                      {item.term}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        isResult ? "text-primary-foreground/90" : "text-foreground/80"
                      )}
                    >
                      {item.definition}
                    </p>
                    <p
                      className={cn(
                        "mt-4 text-xs font-medium",
                        isResult ? "text-primary-foreground/80" : "text-muted-foreground"
                      )}
                    >
                      {item.example}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* essence-explanation */}
      <Reveal>
        <section id="essence-explanation" className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("essence.eyebrow")}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("essence.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{t("essence.subtitle")}</p>
            </div>
            <div className="space-y-6">
              {essenceRows.map((row, i) => (
                <div key={i} className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
                  <div className="rounded-xl border border-border bg-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("essence.macroLabel")}
                    </p>
                    <p className="mt-2 leading-relaxed text-foreground">{row.macro}</p>
                  </div>
                  <ArrowRight className="hidden h-5 w-5 text-primary md:block" aria-hidden="true" />
                  <div className="rounded-xl border border-border bg-muted p-5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      {t("essence.microLabel")}
                    </p>
                    <p className="mt-2 leading-relaxed text-foreground">{row.micro}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* common-mistakes */}
      <Reveal>
        <section id="common-mistakes" className="bg-muted px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 max-w-2xl mx-auto text-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-accent">
                {t("mistakes.eyebrow")}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("mistakes.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{t("mistakes.subtitle")}</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {mistakes.map((item, i) => (
                <div key={i} className="rounded-2xl border border-accent/30 bg-accent/10 p-6">
                  <div className="flex items-center gap-2 text-accent">
                    <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                    <span className="font-semibold">{item.title}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* practice-quiz */}
      <Reveal>
        <section id="practice-quiz" className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="mb-10 max-w-2xl">
              <span className="text-sm font-semibold uppercase tracking-wide text-primary">
                {t("quiz.eyebrow")}
              </span>
              <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                {t("quiz.title")}
              </h2>
              <p className="mt-3 text-pretty leading-relaxed text-foreground/80">{t("quiz.subtitle")}</p>
            </div>
            <PracticeQuiz />
          </div>
        </section>
      </Reveal>
    </main>
  );
}