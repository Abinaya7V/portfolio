"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { ProjectItem, SITE_CONTENT } from "@/lib/content";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectCard({
  project,
  index,
  reduceMotion,
}: {
  project: ProjectItem;
  index: number;
  reduceMotion: boolean | null;
}) {
  const [imageError, setImageError] = useState(false);
  const primaryUrl = project.live ?? project.github;
  const primaryLabel = project.live
    ? `${project.title}, live demo (opens in a new tab)`
    : `${project.title}, GitHub repository (opens in a new tab)`;

  return (
    <motion.article
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        transition: {
          duration: reduceMotion ? 0 : 0.6,
          delay: reduceMotion ? 0 : index * 0.08,
          ease: "easeOut" as const,
        },
      }}
      viewport={{ once: true, amount: 0.15 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-card text-ink shadow-lg"
    >
      {/* Top Visual: 16/10 tinted backdrop + browser window */}
      <a
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={primaryLabel}
        data-cursor="view"
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-slate-deep/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/10"
        />

        {/* Status Pill */}
        <span className="absolute left-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ink backdrop-blur-md shadow-sm">
          {project.status === "Completed" ? (
            <Check className="h-3.5 w-3.5 text-slate-deep" aria-hidden="true" />
          ) : (
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!reduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-slate opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-slate-deep" />
            </span>
          )}
          <span>{project.status}</span>
        </span>

        {/* Browser Window Frame */}
        <div
          className={`relative z-10 ml-5 mt-12 h-full w-[calc(100%-1.25rem)] overflow-hidden rounded-tl-xl border border-ink/10 bg-white shadow-2xl transition-transform duration-300 ease-out sm:ml-7 sm:mt-14 sm:w-[calc(100%-1.75rem)] ${
            reduceMotion ? "" : "group-hover:-translate-y-1 group-hover:scale-[1.03]"
          }`}
        >
          {/* Browser Top Bar */}
          <div className="flex items-center gap-1.5 border-b border-ink/10 bg-[#F0F0EF] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-ink/20" />
            <span className="h-2 w-2 rounded-full bg-ink/20" />
          </div>

          {/* Screenshot or Placeholder */}
          <div className="relative h-full w-full bg-[#E8E7E5]">
            {!imageError ? (
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
                onError={() => setImageError(true)}
              />
            ) : (
              <div
                role="img"
                aria-label={project.imageAlt}
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EAE9E7] to-[#D6D5D2] p-6 text-center"
              >
                <p className="text-xs sm:text-sm font-medium text-ink/70">
                  Add screenshot at {project.image.replace(/^\//, "")}
                </p>
              </div>
            )}
          </div>
        </div>
      </a>

      {/* Bottom Info Panel */}
      <div className="flex flex-1 flex-col bg-card p-6 sm:p-7">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          {project.category}
        </p>

        <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={primaryLabel}
            data-cursor="view"
            className="rounded-sm transition-colors hover:text-slate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            {project.title}
          </a>
        </h3>

        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
          {project.description}
        </p>

        <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-muted">
          My role
        </p>
        <p className="mt-1 text-sm leading-relaxed text-ink/80">
          {project.role}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-muted">
          {project.tech}
        </p>

        {/* Footer Row */}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-3 border-t border-ink/10 pt-5">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository (opens in a new tab)`}
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-4 py-2 text-xs sm:text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo (opens in a new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs sm:text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <span>Live demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const { projects } = SITE_CONTENT;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 bg-gradient-to-b from-[#4F7385] to-[#6E8C9C] text-white"
    >
      {/* Top 11vh blend from #E4E3E1 into slate-teal */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[11vh] w-full bg-gradient-to-b from-page to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 20,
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
            id="projects-heading"
            className="font-bold tracking-tight text-white text-[clamp(2rem,4.5vw,4rem)] leading-[1.05]"
          >
            {projects.heading}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/90">
            {projects.subheading}
          </p>
        </motion.div>

        {/* 2x2 Project Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 sm:gap-8">
          {projects.items.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>

      {/* Bottom 11vh blend back to #E4E3E1 */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[11vh] w-full bg-gradient-to-b from-transparent to-page"
      />
    </section>
  );
}
