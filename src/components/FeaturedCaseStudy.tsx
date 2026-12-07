"use client";

import { CASE_STUDIES, type CaseStudy, type CaseStudyCardKey } from "@/lib/data";
import { motion } from "framer-motion";

const CARDS: {
  key: CaseStudyCardKey;
  label: string;
  icon: string;
  delay: number;
  badgeClass: string;
}[] = [
  {
    key: "problem",
    label: "01 · The Problem",
    icon: "⚠️",
    delay: 0.1,
    badgeClass: "bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/30",
  },
  {
    key: "whatIDid",
    label: "02 · What I Did",
    icon: "🔍",
    delay: 0.15,
    badgeClass: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/30",
  },
  {
    key: "insight",
    label: "03 · Key Insight",
    icon: "💡",
    delay: 0.2,
    badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/30",
  },
  {
    key: "impact",
    label: "04 · Business Impact",
    icon: "🎯",
    delay: 0.25,
    badgeClass:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30",
  },
];

function CaseStudySection({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <section id={caseStudy.id} className="py-8 sm:py-10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          {/* Apple Frosted Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md mb-3">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="font-mono text-xs font-semibold text-accent uppercase tracking-wider">
              {caseStudy.badge}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            {caseStudy.title}
          </h2>
          <p className="mt-2.5 max-w-3xl text-zinc-700 dark:text-zinc-300 text-base sm:text-lg leading-relaxed">
            {caseStudy.summary}
          </p>
        </motion.div>

        {/* 4-Step Analytical Breakdown */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CARDS.map((card) => (
            <motion.div
              key={card.key}
              className="apple-glass-card p-6 rounded-2xl bg-white/95 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: card.delay }}
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span
                    className={`font-mono text-xs font-bold px-3 py-1 rounded-full ${card.badgeClass}`}
                  >
                    {caseStudy.labels?.[card.key] ?? card.label}
                  </span>
                  <span className="text-xl" aria-hidden="true">
                    {card.icon}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2 tracking-tight">
                  {caseStudy.headings[card.key]}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                  {caseStudy[card.key]}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Strip */}
        <motion.div
          className="mt-6 apple-glass p-4 sm:p-5 rounded-2xl bg-white/95 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-300 font-bold">
              Tools &amp; Techniques Used:
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {caseStudy.tools.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-xs font-mono font-medium bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-full border border-zinc-300/80 dark:border-zinc-700/80 shadow-2xs"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>

        {(caseStudy.note || caseStudy.source) && (
          <p className="mt-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {caseStudy.note}
            {caseStudy.source && (
              <>
                {" "}
                <a
                  href={caseStudy.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-accent underline underline-offset-2 hover:text-accent-light"
                >
                  {caseStudy.source.label}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </section>
  );
}

export default function FeaturedCaseStudy() {
  return (
    <>
      {CASE_STUDIES.map((caseStudy) => (
        <CaseStudySection key={caseStudy.id} caseStudy={caseStudy} />
      ))}
    </>
  );
}
