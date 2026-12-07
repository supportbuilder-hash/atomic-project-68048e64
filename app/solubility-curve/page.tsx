"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, Check, AlertTriangle } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import Hero from "@/components/blocks/Hero";
import FeatureGrid, { type FeatureItem } from "@/components/blocks/FeatureGrid";
import CTA from "@/components/blocks/CTA";
import { Section, SectionHeader } from "@/components/blocks/shared";
import { cn } from "@/lib/utils";

type CurvePoint = { title: string; description: string };
type PracticeQuestion = { question: string; steps: string[]; answer: string };

export default function SolubilityCurvePage() {
  const t = useTranslations("solubilityCurve");
  const tCta: (key: string) => string = useTranslations("cta");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const readingPoints = Array.isArray(t.raw("readingPoints"))
    ? (t.raw("readingPoints") as CurvePoint[])
    : [];
  const featureItems: FeatureItem[] = readingPoints.map((p) => ({
    title: p.title,
    description: p.description,
  }));

  const questions = Array.isArray(t.raw("questions"))
    ? (t.raw("questions") as PracticeQuestion[])
    : [];

  return (
    <main className="bg-background text-foreground">
      <Hero
        variant="mesh"
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        image={{
          src: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/40c12c3bdb404d408a3efd9546f1c961.jpg",
          alt: "化学课本上的溶解度曲线图",
        }}
        primaryCta={{ label: t("hero.cta"), href: "#questions" }}
      />

      <FeatureGrid
        variant="glass"
        columns={3}
        eyebrow={t("readingEyebrow")}
        title={t("readingTitle")}
        subtitle={t("readingSubtitle")}
        items={featureItems}
      />

      <Section id="questions" className="bg-muted/40">
        <SectionHeader
          eyebrow={t("questionsEyebrow")}
          title={t("questionsTitle")}
          subtitle={t("questionsSubtitle")}
        />
        <div className="mx-auto flex max-w-3xl flex-col gap-5">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={index} delay={index * 0.05}>
                <div className="rounded-2xl border border-border bg-card surface-elevated transition duration-300">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
                  >
                    <p className="text-base font-medium leading-relaxed text-foreground text-pretty">
                      {item.question}
                    </p>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-6 pb-6 pt-4">
                      <ol className="space-y-2">
                        {item.steps.map((step, stepIndex) => (
                          <li
                            key={stepIndex}
                            className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 flex items-start gap-2 rounded-xl bg-primary/10 p-4 text-sm font-medium text-foreground">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{item.answer}</span>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <CTA
        variant="gradient"
        title={t("cta.title")}
        subtitle={t("cta.subtitle")}
        primaryCta={{ label: tCta("primary"), href: "/crystallization" }}
        secondaryCta={{ label: t("cta.secondary"), href: "/exam-2026" }}
      />
    </main>
  );
}
