"use client";

import { useTranslations } from "next-intl";
import { Star } from 'lucide-react';
import Hero from "@/components/blocks/Hero";
import FeatureGrid, { type FeatureItem } from "@/components/blocks/FeatureGrid";
import CTA from "@/components/blocks/CTA";
import { Section, SectionHeader } from "@/components/blocks/shared";
import Reveal from "@/components/Reveal";
import { cn } from "@/lib/utils";

type PredictionItem = {
  topic: string;
  level: number;
  question: string;
  strategy: string;
};

export default function Exam2027PredictionPage() {
  const t = useTranslations();
  const tCta: (key: string) => string = useTranslations("cta");

  const trends = Array.isArray(t.raw("exam2027.trends")) ? (t.raw("exam2027.trends") as FeatureItem[]) : [];
  const predictions = Array.isArray(t.raw("exam2027.predictions"))
    ? (t.raw("exam2027.predictions") as PredictionItem[])
    : [];

  return (
    <main>
      <Hero
        eyebrow={t("exam2027.hero.eyebrow")}
        title={t("exam2027.hero.title")}
        subtitle={t("exam2027.hero.subtitle")}
        image={{
          src: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/347083ec71514f8695bce21f398ab5fc.jpg",
          alt: t("exam2027.hero.imageAlt"),
        }}
        primaryCta={{ label: t("exam2027.hero.cta"), href: "#predictions" }}
        variant="mesh"
      />

      <FeatureGrid
        eyebrow={t("exam2027.trendsEyebrow")}
        title={t("exam2027.trendsTitle")}
        subtitle={t("exam2027.trendsSubtitle")}
        items={trends}
        columns={3}
        variant="glass"
      />

      <Section id="predictions">
        <SectionHeader
          eyebrow={t("exam2027.predictionsEyebrow")}
          title={t("exam2027.predictionsTitle")}
          subtitle={t("exam2027.predictionsSubtitle")}
        />
        <div className="space-y-6">
          {predictions.map((item, i) => (
            <Reveal key={item.topic + i} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-card p-6 surface-elevated">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {item.topic}
                  </span>
                  <div className="flex items-center gap-1" aria-label={t("exam2027.levelLabel")}>
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className={cn(
                          "h-3.5 w-3.5",
                          starIndex < item.level ? "fill-primary text-primary" : "text-muted-foreground/30",
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-base font-medium leading-relaxed text-foreground text-pretty">
                  {item.question}
                </p>
                <div className="mt-5 rounded-xl bg-primary/5 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    {t("exam2027.strategyLabel")}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.strategy}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA
        title={t("exam2027.cta.title")}
        subtitle={t("exam2027.cta.subtitle")}
        primaryCta={{ label: tCta("practice"), href: "/comprehensive-practice" }}
        secondaryCta={{ label: tCta("viewExam2026"), href: "/exam-2026" }}
        variant="gradient"
      />
    </main>
  );
}
