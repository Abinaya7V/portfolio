"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Award, Medal, Plus, Trophy } from "lucide-react";
import { AchievementItem, SITE_CONTENT } from "@/lib/content";

function PrizePill({
  item,
  reduceMotion,
}: {
  item: AchievementItem;
  reduceMotion: boolean | null;
}) {
  const toneClass =
    item.tone === "dark"
      ? "bg-ink text-white"
      : item.tone === "teal"
        ? "bg-slate text-white"
        : "border border-slate bg-transparent text-ink";

  const Icon =
    item.tone === "dark" ? Trophy : item.tone === "teal" ? Medal : Award;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap ${toneClass}`}
    >
      {item.pulsingDot ? (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          {!reduceMotion && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate opacity-75" />
          )}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-slate" />
        </span>
      ) : (
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{item.badge}</span>
    </span>
  );
}

export default function Achievements() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();
  const { achievements } = SITE_CONTENT;

  const toggleRow = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-page section-y scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: {
              duration: shouldReduceMotion ? 0 : 0.6,
              ease: "easeOut" as const,
            },
          }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 sm:mb-12"
        >
          <h2
            id="achievements-heading"
            className="font-bold tracking-tight text-ink text-[clamp(2rem,4.5vw,4rem)] leading-[1.05]"
          >
            {achievements.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted">
            {achievements.subheading}
          </p>
        </motion.div>

        {/* Accordion List */}
        <div className="border-t border-slate/45">
          {achievements.items.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `achievement-btn-${item.number}`;
            const panelId = `achievement-panel-${item.number}`;

            return (
              <motion.div
                key={item.number}
                initial={{
                  opacity: shouldReduceMotion ? 1 : 0,
                  y: shouldReduceMotion ? 0 : 24,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: "easeOut" as const,
                  },
                }}
                viewport={{ once: true, amount: 0.15 }}
                className="border-b border-slate/45"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  data-cursor="open"
                  onClick={() => toggleRow(index)}
                  className="group flex w-full items-start justify-between gap-4 py-5 sm:py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset"
                >
                  <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span className="mt-1 text-xs font-semibold tracking-widest text-muted">
                        {item.number}
                      </span>
                      <div>
                        <span className="block text-xl sm:text-2xl font-bold tracking-tight text-ink transition-colors group-hover:text-slate">
                          {item.title}
                        </span>
                        {item.event && (
                          <span className="mt-1 block text-xs sm:text-sm text-muted">
                            {item.event}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pl-8 md:pl-0">
                      <PrizePill item={item} reduceMotion={shouldReduceMotion} />
                    </div>
                  </div>

                  {/* 36px Circle Plus Icon */}
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate/45 text-ink transition-colors group-hover:border-slate group-hover:bg-slate group-hover:text-white"
                  >
                    <Plus
                      className={`h-4 w-4 transition-transform duration-300 ${
                        isOpen ? "rotate-45" : "rotate-0"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.3,
                        ease: "easeOut",
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 pl-8 sm:pl-10 pr-4 space-y-4">
                        <p className="max-w-[65ch] text-sm sm:text-base leading-relaxed text-muted">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap gap-x-8 gap-y-2 pt-1">
                          {item.award && (
                            <div>
                              <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                                Award
                              </span>
                              <span className="text-sm font-medium text-ink">
                                {item.award}
                              </span>
                            </div>
                          )}
                          {item.event && (
                            <div>
                              <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                                Event
                              </span>
                              <span className="text-sm font-medium text-ink">
                                {item.event}
                              </span>
                            </div>
                          )}
                          {item.currentStage && (
                            <div>
                              <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">
                                Current stage
                              </span>
                              <span className="text-sm font-medium text-ink">
                                {item.currentStage}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
