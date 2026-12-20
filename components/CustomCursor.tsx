"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type CursorKind = "view" | "open" | "hello" | null;

interface SparkleBurst {
  id: number;
  x: number;
  y: number;
  particles: { angle: number; dist: number; color: string }[];
}

const LABELS: Record<Exclude<CursorKind, null>, string> = {
  view: "View",
  open: "Open",
  hello: "Say hi",
};

export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [kind, setKind] = useState<CursorKind>(null);
  const [pressed, setPressed] = useState(false);
  const [bursts, setBursts] = useState<SparkleBurst[]>([]);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 300, damping: 28 });
  const y = useSpring(rawY, { stiffness: 300, damping: 28 });

  useEffect(() => {
    if (shouldReduceMotion) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const getCursorKind = (target: EventTarget | null): CursorKind => {
      if (!(target instanceof Element)) return null;
      const el = target.closest<HTMLElement>("[data-cursor]");
      const val = el?.dataset.cursor;
      if (val === "view" || val === "open" || val === "hello") return val;
      return null;
    };

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      setKind(getCursorKind(e.target));
    };

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      const currentKind = getCursorKind(e.target);
      if (currentKind) {
        const id = Date.now() + Math.random();
        const particles = Array.from({ length: 6 }, (_, i) => ({
          angle: (Math.PI * 2 * i) / 6 + (Math.random() * 0.5 - 0.25),
          dist: 28 + Math.random() * 12,
          color: i % 2 === 0 ? "#4F7385" : "#0E1116",
        }));
        setBursts((prev) => [...prev, { id, x: e.clientX, y: e.clientY, particles }]);
        window.setTimeout(() => {
          setBursts((prev) => prev.filter((b) => b.id !== id));
        }, 650);
      }
    };

    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      setKind(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  const isExpanded = kind !== null;
  const size = isExpanded ? 72 : 14;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Main follower ring / label */}
      <motion.div
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          mixBlendMode: isExpanded ? "normal" : "difference",
        }}
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.8 : 1,
          backgroundColor: isExpanded
            ? "rgba(79, 115, 133, 0.85)"
            : "rgba(255, 255, 255, 0)",
          borderWidth: isExpanded ? 0 : 1.5,
        }}
        transition={{
          type: "spring",
          stiffness: 350,
          damping: 24,
        }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border-white"
      >
        {isExpanded && (
          <span className="text-xs font-semibold tracking-wide text-white">
            {LABELS[kind]}
          </span>
        )}
      </motion.div>

      {/* Click ripple + 6-sparkle burst */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <motion.span
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.8, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="block h-10 w-10 rounded-full border border-slate"
            />
            {burst.particles.map((p, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos(p.angle) * p.dist,
                  y: Math.sin(p.angle) * p.dist,
                  opacity: 0,
                  scale: 0.5,
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                style={{ color: p.color }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] leading-none"
              >
                ✦
              </motion.span>
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
