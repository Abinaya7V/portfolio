"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Briefcase, Lightbulb, Users } from "lucide-react";
import { BeyondLeadershipItem, SITE_CONTENT } from "@/lib/content";

const LEADERSHIP_ICONS: Record<
  BeyondLeadershipItem["icon"],
  typeof Users
> = {
  users: Users,
  lightbulb: Lightbulb,
  briefcase: Briefcase,
  book: BookOpen,
};

export default function BeyondTheCode() {
  const shouldReduceMotion = useReducedMotion();
  const { beyondTheCode } = SITE_CONTENT;

  const fadeUp = {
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
      id="beyond-the-code"
      aria-labelledby="beyond-heading"
      className="bg-page section-y scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 space-y-14 sm:space-y-16">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
        >
          <h2
            id="beyond-heading"
            className="font-bold tracking-tight text-ink text-[clamp(2rem,4.5vw,4rem)] leading-[1.05]"
          >
            {beyondTheCode.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted">
            {beyondTheCode.subheading}
          </p>
        </motion.div>

        {/* PART A: Leadership & Responsibilities (2x2 Grid) */}
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-muted">
            {beyondTheCode.leadershipLabel}
          </p>

          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
            {beyondTheCode.leadership.map((item, index) => {
              const Icon = LEADERSHIP_ICONS[item.icon];
              const isLeadership = item.tier === "leadership";

              return (
                <motion.li
                  key={`${item.role}-${item.org}`}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={index}
                  whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                  className={`rounded-2xl border transition-shadow ${
                    isLeadership
                      ? "border-slate-deep/30 bg-slate p-7 sm:p-8 text-white"
                      : "border-ink/10 bg-card p-5 sm:p-6 text-ink"
                  }`}
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                      isLeadership
                        ? "bg-white/15 text-white"
                        : "bg-ink/5 text-ink"
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3
                    className={`mt-5 font-bold tracking-tight ${
                      isLeadership
                        ? "text-2xl sm:text-3xl text-white"
                        : "text-xl text-ink"
                    }`}
                  >
                    {item.role}
                  </h3>

                  <p
                    className={`mt-1 text-sm font-medium ${
                      isLeadership ? "text-white/85" : "text-muted"
                    }`}
                  >
                    {item.org}
                  </p>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isLeadership ? "text-white/85" : "text-muted"
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* PART B: Event Coordination & Contributions */}
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
            {beyondTheCode.eventsLabel}
          </p>

          <ul className="border-t border-slate/45">
            {beyondTheCode.events.map((item, index) => (
              <motion.li
                key={item.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                className="grid grid-cols-1 gap-2 border-b border-slate/45 py-5 sm:py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <span className="md:col-span-4 text-xs sm:text-sm font-medium uppercase tracking-wide text-muted">
                  {item.label}
                </span>
                <p className="md:col-span-8 text-xl sm:text-2xl font-medium tracking-tight text-ink">
                  {item.text}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
