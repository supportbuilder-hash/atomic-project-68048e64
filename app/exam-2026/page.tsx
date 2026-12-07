"use client";

import { useTranslations } from "next-intl";
import Hero from "@/components/blocks/Hero";
import CTA from "@/components/blocks/CTA";
import { Section, SectionHeader } from "@/components/blocks/shared";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

type ExamQuestion = {
  topic: string;
  level: number;
  question: string;
  analysis: string;
  pitfall: string;
};

type TrendPoint = { title: string; description: string };

export default function Exam2026Page() {
  const t = useTranslations("exam2026");
  const tCta: (key: string) => string = useTranslations("cta");

  const questions = Array.isArray(t.raw("questions")) ? (t.raw("questions") as ExamQuestion[]) : [];
  let trends: TrendPoint[] = [];
  try {
    const trendsRaw = t.raw("trends");
    trends = Array.isArray(trendsRaw) ? (trendsRaw as TrendPoint[]) : [];
  } catch {
    trends = [];
  }

  return (
    <main className="bg-background text-foreground">
      <Hero
        variant="mesh"
        eyebrow="2026年上海中考"
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        primaryCta={{ label: t("hero.cta"), href: "#questions" }}
        image={{
          src: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/156c016f0aaf463b9bbba805747556ed.jpg",
          alt: "初三化学课堂溶液实验场景",
        }}
      />

      <Section id="questions">
        <SectionHeader eyebrow={t("questions.eyebrow")} title={t("questions.title")} subtitle={t("questions.subtitle")} />
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {questions.map((item, i) => (
            <Reveal key={item.topic + i} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-card p-6 surface-elevated">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {item.topic}
                  </span>
                  <div className="flex items-center gap-1" aria-label={`难度 ${item.level} / 5`}>
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <span
                        key={starIndex}
                        className={cn(
                          "h-2.5 w-2.5 rounded-full",
                          starIndex < item.level ? "bg-primary" : "bg-muted-foreground/20",
                        )}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-base font-medium leading-relaxed text-foreground text-pretty">
                  {item.question}
                </p>
                <div className="mt-5 rounded-xl bg-muted p-4">
                  <h3 className="text-sm font-semibold text-foreground">解题思路与详细解析</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.analysis}</p>
                </div>
                <div className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm leading-relaxed text-foreground">
                  <span className="font-semibold text-destructive">易错提示：</span>
                  {item.pitfall}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {trends.length > 0 ? (
        <Section className="bg-muted/40">
          <SectionHeader eyebrow={t("trends_eyebrow")} title={t("trends_title")} subtitle={t("trends_subtitle")} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trends.map((point, i) => (
              <div key={point.title + i} className="rounded-lg border border-border bg-card p-6 text-card-foreground shadow-sm">
                <h3 className="font-display text-lg font-semibold">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : (
        <Section className="bg-muted/40">
          <SectionHeader eyebrow={t("overview_eyebrow")} title={t("overview_title")} />
          <div className="mx-auto max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground">
            <p>{t("overview_paragraph1")}</p>
            <p>{t("overview_paragraph2")}</p>
          </div>
        </Section>
      )}

      <CTA
        variant="gradient"
        title={t("cta.title")}
        subtitle={t("cta.subtitle")}
        primaryCta={{ label: tCta("primary"), href: "/comprehensive-practice" }}
        secondaryCta={{ label: t("cta.secondary"), href: "/exam-2027-prediction" }}
      />
    </main>
  );
}
