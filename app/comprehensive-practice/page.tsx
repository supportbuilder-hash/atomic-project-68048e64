"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, Check } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import Hero from "@/components/blocks/Hero";
import FeatureGrid, { type FeatureItem } from "@/components/blocks/FeatureGrid";
import CTA from "@/components/blocks/CTA";
import { Section, SectionHeader } from "@/components/blocks/shared";
import { cn } from "@/lib/utils";

type LevelItem = { label: string; description: string };
type QuestionItem = { level: string; question: string; steps: string[]; answer: string };

export default function ComprehensivePracticePage() {
  const t = useTranslations();
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set([0]));

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const levelsRaw = t.raw("practice.levels");
  const levels: LevelItem[] = Array.isArray(levelsRaw) ? (levelsRaw as LevelItem[]) : [];
  const featureItems: FeatureItem[] = levels.map((level) => ({
    title: level.label,
    description: level.description,
  }));

  const questionsRaw = t.raw("practice.questions");
  const questions: QuestionItem[] = Array.isArray(questionsRaw) ? (questionsRaw as QuestionItem[]) : [];

  let ctaTitle = t("cta.primary");
  let ctaSubtitle: string | undefined;
  try {
    ctaTitle = t("practice.cta.title");
  } catch {
    ctaTitle = t("cta.primary");
  }
  try {
    ctaSubtitle = t("practice.cta.subtitle");
  } catch {
    ctaSubtitle = undefined;
  }

  return (
    <main className="bg-background text-foreground">
      <Hero
        variant="mesh"
        eyebrow="综合计算专题"
        title={t("practice.hero.title")}
        subtitle={t("practice.hero.subtitle")}
        image={{
          src: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/d323e7a89743483f9dcfb6cb50885a25.jpg",
          alt: "笔记本上写满化学计算公式与草稿",
        }}
        primaryCta={{ label: t("cta.primary"), href: "#practice" }}
      />

      <FeatureGrid
        variant="cards"
        columns={3}
        eyebrow={t("practice.levelsEyebrow")}
        title={t("practice.levelsTitle")}
        subtitle={t("practice.levelsSubtitle")}
        items={featureItems}
      />

      <Section id="practice" className="bg-muted/40">
        <SectionHeader
          eyebrow={t("practice.questionsEyebrow")}
          title={t("practice.questionsTitle")}
          subtitle={t("practice.questionsSubtitle")}
        />
        <div className="space-y-5">
          {questions.map((item, index) => {
            const isOpen = openIndices.has(index);
            return (
              <Reveal key={index} delay={index * 0.05}>
                <div className="rounded-2xl border border-border bg-card surface-elevated transition duration-300">
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-2xl"
                  >
                    <div className="min-w-0">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        {item.level}
                      </span>
                      <p className="mt-3 text-base font-medium leading-relaxed text-foreground text-pretty">
                        {item.question}
                      </p>
                    </div>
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
                          <li key={stepIndex} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-4 rounded-xl bg-primary/10 p-4 font-semibold text-foreground">
                        {item.answer}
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
        title={ctaTitle}
        subtitle={ctaSubtitle}
        primaryCta={{ label: t("practice.ctaExam2026"), href: "/exam-2026" }}
        secondaryCta={{ label: t("practice.ctaExam2027"), href: "/exam-2027-prediction" }}
      />
    </main>
  );
}
