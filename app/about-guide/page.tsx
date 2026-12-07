"use client";

import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import Hero from "@/components/blocks/Hero";
import FeatureGrid, { type FeatureItem } from "@/components/blocks/FeatureGrid";
import FAQ, { type FAQItem } from "@/components/blocks/FAQ";
import { Section, SectionHeader } from "@/components/blocks/shared";

type MindMapNode = { node: string; children: string[] };

export default function AboutGuidePage() {
  const t = useTranslations("guide");

  const tips = Array.isArray(t.raw("tips")) ? (t.raw("tips") as FeatureItem[]) : [];
  const mindmap = Array.isArray(t.raw("mindmap")) ? (t.raw("mindmap") as MindMapNode[]) : [];
  const faq = Array.isArray(t.raw("faq")) ? (t.raw("faq") as FAQItem[]) : [];

  return (
    <main className="bg-background text-foreground">
      <Hero
        eyebrow="学习指南"
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        image={{
          src: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/f0b309b26a654cdbbfb4349efe24db08.jpg",
          alt: "学生在书桌前整理化学笔记",
        }}
        primaryCta={{ label: "开始学习", href: "/solution-essence" }}
        secondaryCta={{ label: "查看思维导图", href: "#mindmap" }}
        variant="mesh"
      />

      <FeatureGrid
        eyebrow="学习方法"
        title="初三化学学习方法建议"
        items={tips}
        columns={3}
        variant="glass"
      />

      <Section id="mindmap">
        <SectionHeader title="知识体系思维导图" subtitle="从溶液的本质出发,梳理各知识点之间的内在联系" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {mindmap.map((item, i) => (
            <Reveal key={item.node} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm surface-elevated">
                <h3 className="font-display text-lg font-semibold text-primary">{item.node}</h3>
                <ul className="mt-4 space-y-2">
                  {(item.children ?? []).map((child) => (
                    <li key={child} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        •
                      </span>
                      <span>{child}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <FAQ
        eyebrow="常见问题"
        title="关于本网站的常见问题"
        items={faq}
        variant="card"
      />
    </main>
  );
}
