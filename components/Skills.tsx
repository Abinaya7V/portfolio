"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONTENT, SkillItem } from "@/lib/content";
import { SKILL_ICON_MAP } from "@/components/skills/iconMap";

interface ChipGroupProps {
  label: string;
  items: SkillItem[];
  isTealCard: boolean;
  isLearning?: boolean;
  layout?: "wrap" | "list";
  reduceMotion: boolean | null;
}

function ChipGroup({
  label,
  items,
  isTealCard,
  isLearning = false,
  layout = "wrap",
  reduceMotion,
}: ChipGroupProps) {
  return (
    <div>
      <p
        className={`mb-2.5 text-[11px] font-semibold uppercase tracking-wide ${
          isTealCard
            ? "inline-block rounded bg-slate-deep px-2 py-0.5 text-white"
            : "text-muted"
        }`}
      >
        {label}
      </p>
      <ul
        aria-label={label}
        className={
          layout === "list"
            ? "flex flex-col items-start gap-2"
            : "flex flex-wrap gap-2"
        }
      >
        {items.map((item) => {
          const Icon = SKILL_ICON_MAP[item.icon];
          const chipClass = isTealCard
            ? isLearning
              ? "border border-dashed border-white/35 bg-transparent text-white/90"
              : "border border-white/25 bg-white/10 text-white"
            : isLearning
              ? "border border-dashed border-ink/25 bg-transparent text-ink/80 hover:border-slate hover:text-slate"
              : "border border-ink/10 bg-white/60 text-ink hover:border-slate hover:text-slate";

          return (
            <li
              key={item.name}
              className={`group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-transform duration-200 ${
                reduceMotion ? "" : "hover:-translate-y-0.5"
              } ${chipClass}`}
            >
              {Icon && (
                <Icon
                  className="h-[18px] w-[18px] shrink-0 text-current"
                  aria-hidden="true"
                />
              )}
              <span>{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();
  const { skills } = SITE_CONTENT;

  const cardVariants = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-page section-y scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          className="mb-10 sm:mb-12"
        >
          <h2
            id="skills-heading"
            className="font-bold tracking-tight text-ink text-[clamp(2rem,4.5vw,4rem)] leading-[1.05]"
          >
            {skills.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted">
            {skills.subheading}
          </p>
        </motion.div>

        {/* 6 Category Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {skills.categories.map((category, index) => {
            const isTealCard = index === 1 || index === 4;
            return (
              <motion.article
                key={category.number}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                custom={index}
                className={`flex h-full flex-col rounded-2xl border p-6 sm:p-7 ${
                  isTealCard
                    ? "border-slate-deep/30 bg-slate text-white"
                    : "border-ink/10 bg-card text-ink"
                }`}
              >
                <div>
                  <span
                    className={`block text-xs font-semibold tracking-widest ${
                      isTealCard ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {category.number}
                  </span>
                  <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 space-y-5">
                  <ChipGroup
                    label="Comfortable"
                    items={category.comfortable}
                    isTealCard={isTealCard}
                    layout={category.layout}
                    reduceMotion={shouldReduceMotion}
                  />

                  {category.learning && category.learning.length > 0 && (
                    <ChipGroup
                      label="Currently learning"
                      items={category.learning}
                      isTealCard={isTealCard}
                      isLearning
                      layout={category.layout}
                      reduceMotion={shouldReduceMotion}
                    />
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
