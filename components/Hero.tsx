"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { SITE_CONTENT, SocialLink } from "@/lib/content";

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

function LinkedinIcon({ className }: { className?: string }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_ICONS: Record<
  SocialLink["platform"],
  React.ComponentType<{ className?: string }>
> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
};

export default function Hero() {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { hero } = SITE_CONTENT;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0.35, 1], [1, 0]);
  const contentBlur = useTransform(
    scrollYProgress,
    [0.35, 1],
    ["blur(0px)", "blur(8px)"]
  );
  const mistOpacity = useTransform(scrollYProgress, [0.35, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="hero-gradient relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-between px-5 pb-8 pt-20 sm:px-8 sm:pb-10 sm:pt-24"
    >
      {/* Full-hero mist overlay: pointer-events-none, z-10 (below hero content), starts at scroll 0.35 */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: mistOpacity }}
          className="pointer-events-none absolute inset-0 z-10 bg-page"
        />
      )}
      {/* Top Greeting */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px]">
        <p className="text-lg sm:text-xl font-normal text-ink">
          {hero.greeting}
        </p>
      </div>

      {/* Hanging Lanyard ID Badge (direct child of section so strap starts at y = 0) */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: contentOpacity }
        }
        className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center"
      >
        <motion.div
          aria-label="Abinaya Velliyangiri ID Badge"
          style={{ transformOrigin: "top center" }}
          initial={shouldReduceMotion ? { rotate: 0 } : { rotate: -2.8 }}
          animate={
            shouldReduceMotion
              ? { rotate: 0 }
              : {
                  rotate: [2.5, -1.5, 1.2, -0.8, 0.8, -0.8],
                }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : {
                  duration: 8,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }
          }
          whileHover={shouldReduceMotion ? undefined : { rotate: 1.8, scale: 1.015 }}
          drag={!shouldReduceMotion}
          dragSnapToOrigin
          dragElastic={0.12}
          className="pointer-events-auto flex flex-col items-center cursor-grab active:cursor-grabbing select-none scale-90 sm:scale-100 origin-top"
        >
        {/* Teal Lanyard Strap */}
        <div className="relative flex h-24 sm:h-32 md:h-36 w-7 sm:w-8 items-center justify-center overflow-hidden bg-slate-deep shadow-md">
          <span
            className="whitespace-nowrap text-[8px] sm:text-[9px] font-semibold uppercase tracking-[0.22em] text-white/85"
            style={{ writingMode: "vertical-rl" }}
          >
            {hero.badge.lanyardText}
          </span>
        </div>

        {/* Metal Ring / Clip (SVG) */}
        <svg
          width="36"
          height="24"
          viewBox="0 0 36 24"
          fill="none"
          className="-mt-1 z-10 drop-shadow-sm"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="1"
            width="16"
            height="10"
            rx="3"
            stroke="#D8DFE3"
            strokeWidth="2.5"
            fill="#5C6B73"
          />
          <circle
            cx="18"
            cy="15"
            r="6.5"
            stroke="#E6ECEF"
            strokeWidth="2.5"
            fill="none"
          />
          <rect x="13" y="19" width="10" height="4" rx="1.5" fill="#9AA6AC" />
        </svg>

        {/* Vertical Rounded-Rectangle ID Card */}
        <div className="-mt-1 w-[190px] sm:w-[225px] md:w-[248px] rounded-2xl border border-white/25 bg-[#5B8497] p-3.5 sm:p-4 shadow-2xl relative overflow-hidden">
          {/* Subtle diagonal sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/15"
          />

          {/* Card Header: Stacked Name */}
          <div className="relative z-10 leading-none">
            <p className="text-base sm:text-lg font-black uppercase tracking-tight text-ink">
              {hero.badge.firstName}
            </p>
            <p className="text-sm sm:text-base font-bold uppercase tracking-tight text-white/95">
              {hero.badge.lastName}
            </p>
          </div>

          {/* Card Centre: Grayscale Photo */}
          <div className="relative z-10 my-3 aspect-[4/4.3] w-full overflow-hidden rounded-lg bg-slate-deep/40 border border-white/20">
            {!imageError ? (
              <Image
                src={hero.badge.photoSrc}
                alt={hero.badge.photoAlt}
                fill
                priority
                sizes="(max-width: 640px) 190px, 248px"
                className="grayscale contrast-110"
                style={{
                  objectFit: "cover",
                  objectPosition: hero.badge.objectPosition,
                }}
                onError={() => setImageError(true)}
              />
            ) : (
              <div
                role="img"
                aria-label={hero.badge.photoAlt}
                className="flex h-full w-full flex-col items-center justify-center bg-mist/40 px-3 text-center"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-ink/80">
                  Photo
                </span>
                <span className="mt-1 text-[10px] text-ink/70">
                  public/images/abinaya.jpg
                </span>
              </div>
            )}
          </div>

          {/* Card Footer: Barcode + ID & Department */}
          <div className="relative z-10 flex items-end justify-between gap-2 pt-0.5">
            <div>
              {/* SVG Barcode */}
              <svg
                width="54"
                height="16"
                viewBox="0 0 54 16"
                fill="none"
                aria-hidden="true"
                className="mb-1"
              >
                <rect x="0" y="0" width="2" height="16" fill="#0E1116" />
                <rect x="4" y="0" width="1" height="16" fill="#0E1116" />
                <rect x="7" y="0" width="3" height="16" fill="#0E1116" />
                <rect x="12" y="0" width="1" height="16" fill="#0E1116" />
                <rect x="15" y="0" width="2" height="16" fill="#0E1116" />
                <rect x="19" y="0" width="4" height="16" fill="#0E1116" />
                <rect x="25" y="0" width="1" height="16" fill="#0E1116" />
                <rect x="28" y="0" width="2" height="16" fill="#0E1116" />
                <rect x="32" y="0" width="1" height="16" fill="#0E1116" />
                <rect x="35" y="0" width="3" height="16" fill="#0E1116" />
                <rect x="40" y="0" width="2" height="16" fill="#0E1116" />
                <rect x="44" y="0" width="1" height="16" fill="#0E1116" />
                <rect x="47" y="0" width="3" height="16" fill="#0E1116" />
                <rect x="52" y="0" width="2" height="16" fill="#0E1116" />
              </svg>
              <p className="text-[9px] font-bold tracking-widest text-ink">
                {hero.badge.idNumber}
              </p>
            </div>

            <p className="text-right text-[8px] sm:text-[9px] font-semibold uppercase leading-tight tracking-wider text-white/90">
              {hero.badge.department}
            </p>
          </div>
        </div>
        </motion.div>
      </motion.div>

      {/* Giant Two-Line Headline */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: contentOpacity, filter: contentBlur }
        }
        className="relative z-20 mx-auto my-auto w-full pt-36 sm:pt-44 md:pt-48"
      >
        <h1 className="text-center font-black uppercase tracking-[-0.04em] leading-[0.85] text-ink select-none">
          <span className="block text-[clamp(3.25rem,15vw,10rem)] sm:text-[clamp(3.25rem,10vw,10rem)]">
            {hero.headlineTop}
          </span>
          <span className="relative z-30 block text-[clamp(3.25rem,15vw,10rem)] sm:text-[clamp(3.25rem,10vw,10rem)]">
            {hero.headlineBottom}
          </span>
        </h1>
      </motion.div>

      {/* Bottom Row: Taglines, Quiet Focus/Location Lines, CTAs, Socials */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { opacity: contentOpacity, filter: contentBlur }
        }
        className="relative z-30 mx-auto w-full max-w-[1440px] pt-8"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          {/* Left Tagline + Quiet Lines + CTAs */}
          <div className="md:col-span-7 space-y-3">
            <p className="max-w-md text-base sm:text-lg font-normal leading-snug text-ink">
              {hero.taglineLeft}
            </p>
            <div className="space-y-1 text-xs sm:text-sm font-normal text-ink/85">
              <p>{hero.focusStrip}</p>
              <p>{hero.locationLine}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={hero.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ice"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="inline-flex items-center rounded-full border border-ink px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-ice"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Right Tagline + Circular Social Icons */}
          <div className="md:col-span-5 flex flex-col items-start md:items-end justify-between gap-4">
            <p className="max-w-xs text-base sm:text-lg font-normal leading-snug text-ink md:text-right">
              {hero.taglineRight}
            </p>

            <div className="flex items-center gap-2.5">
              {hero.socials.map((social) => {
                const Icon = SOCIAL_ICONS[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/40 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
