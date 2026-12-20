"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { contact } = SITE_CONTENT;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-page section-y pb-[clamp(3.5rem,6vw,5.5rem)] scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="rounded-3xl bg-card p-6 sm:p-10 md:p-12 lg:p-16">
          <div className="space-y-6">
            <Reveal index={0}>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                {contact.label}
              </p>
            </Reveal>

            <Reveal index={1}>
              <h2
                id="contact-heading"
                className="font-bold tracking-tight text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02]"
              >
                {contact.heading}
              </h2>
            </Reveal>

            <Reveal index={2}>
              <p className="max-w-[54ch] text-base sm:text-lg leading-relaxed text-muted">
                {contact.description}
              </p>
            </Reveal>

            <Reveal index={3}>
              <a
                href={`mailto:${contact.email}?subject=Hello%20Abinaya`}
                data-cursor="hello"
                aria-label="Start a conversation via email"
                className="group inline-flex items-center gap-3 rounded-xl bg-[#D9D9D7] py-2 pl-5 pr-2 text-sm sm:text-base font-medium text-ink transition-colors hover:bg-[#CECECC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>{contact.ctaLabel}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 items-center justify-center rounded-lg bg-ink text-white transition-transform duration-200 ${
                    shouldReduceMotion
                      ? ""
                      : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Reveal>
          </div>

          <div className="mt-10 border-t border-ink/15 pt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal index={4}>
              <p className="text-xs font-medium text-muted">
                {contact.directEmailLabel}
              </p>
              <a
                href={`mailto:${contact.email}`}
                data-cursor="hello"
                aria-label={`Email ${contact.email}`}
                className="mt-1 inline-block text-xl sm:text-2xl font-medium text-slate hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm break-all"
              >
                {contact.email}
              </a>
            </Reveal>

            <Reveal index={5}>
              <p className="text-xs font-medium text-muted">
                {contact.findMeLabel}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="inline-flex items-center gap-1 text-sm font-medium text-muted transition-colors hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-sm"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
