"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

interface CountUpProps {
  target: string;
  padZero?: boolean;
  decimals?: number;
}

function CountUpValue({ target, padZero = false, decimals = 0 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      setDisplay(target);
      return;
    }

    const numericTarget = parseFloat(target);
    if (Number.isNaN(numericTarget)) {
      setDisplay(target);
      return;
    }

    const duration = 1000;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numericTarget * eased;

      if (decimals > 0) {
        setDisplay(current.toFixed(decimals));
      } else {
        const rounded = Math.round(current);
        setDisplay(padZero ? String(rounded).padStart(2, "0") : String(rounded));
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, shouldReduceMotion, target, padZero, decimals]);

  return (
    <span ref={ref}>
      <span className="sr-only">{target}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export default function About() {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { about } = SITE_CONTENT;

  const fadeUp = {
    hidden: {
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : 20,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 bg-page section-y scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 space-y-12 sm:space-y-14">
        {/* Heading */}
        <motion.h2
          id="about-heading"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={0}
          className="font-bold tracking-tight text-ink text-[clamp(2rem,4.5vw,4rem)] leading-[1.05]"
        >
          {about.heading}
        </motion.h2>

        {/* Two Columns: Photo + Statement */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={1}
            className="md:col-span-4"
          >
            <div className="relative aspect-[3/4] w-full max-w-[260px] sm:max-w-[280px] overflow-hidden rounded-2xl bg-[#D6D5D2]">
              {!imageError ? (
                <Image
                  src={about.photo.src}
                  alt={about.photo.alt}
                  fill
                  sizes="(max-width: 768px) 260px, 280px"
                  className="grayscale contrast-105"
                  style={{
                    objectFit: "cover",
                    objectPosition: about.photo.objectPosition,
                  }}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div
                  role="img"
                  aria-label={about.photo.alt}
                  className="flex h-full w-full items-center justify-center bg-[#D6D5D2] p-5 text-center"
                >
                  <p className="text-xs sm:text-sm font-medium text-ink/75">
                    Add photo at public/images/about.jpg
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={2}
            className="md:col-span-8"
          >
            <p className="font-medium text-ink text-[clamp(1.125rem,1.8vw,1.625rem)] leading-[1.35] tracking-tight">
              {about.statement}
            </p>
          </motion.div>
        </div>

        {/* Quick Stats: 4 compact tiles */}
        <ul
          aria-label="Quick statistics"
          className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 sm:gap-4"
        >
          {about.stats.map((stat, index) => {
            const isSlate = stat.variant === "slate";
            return (
              <motion.li
                key={stat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                className={`flex h-[110px] sm:h-[125px] flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-shadow ${isSlate
                    ? "border-slate-deep/30 bg-slate text-white"
                    : "border-ink/10 bg-card text-ink"
                  }`}
              >
                <div className="flex items-start justify-between">
                  {stat.isText ? (
                    <ShieldCheck
                      className="h-4 w-4 text-white/90"
                      aria-hidden="true"
                    />
                  ) : (
                    <span aria-hidden="true" />
                  )}
                </div>

                <div>
                  {stat.isText ? (
                    <p className="text-lg sm:text-2xl font-extrabold tracking-tight leading-none">
                      {stat.value}
                    </p>
                  ) : (
                    <p className="text-4xl sm:text-[2.75rem] font-extrabold tracking-tight leading-none">
                      <CountUpValue
                        target={stat.value}
                        padZero={stat.padZero}
                        decimals={stat.decimals}
                      />
                    </p>
                  )}
                  <p
                    className={`mt-1.5 text-[13px] font-medium ${isSlate ? "text-white/90" : "text-muted"
                      }`}
                  >
                    {stat.label}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
