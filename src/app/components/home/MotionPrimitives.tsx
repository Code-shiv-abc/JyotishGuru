"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { MOTION } from "@/lib/motion-tokens";

const SILK_EASE: [number, number, number, number] = [
  MOTION.ease[0],
  MOTION.ease[1],
  MOTION.ease[2],
  MOTION.ease[3],
];

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: SILK_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
  stagger = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  lift = false,
}: {
  children: React.ReactNode;
  className?: string;
  lift?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: SILK_EASE },
        },
      }}
      whileHover={lift ? { y: -4, transition: { duration: 0.2 } } : undefined}
      whileTap={lift ? { scale: 0.985 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(() =>
    decimals > 0 ? target.toFixed(decimals) : target.toLocaleString("en-IN")
  );

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let rafId = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString("en-IN")
      );
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduceMotion, target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function SacredMandalaBg({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 400"
      className={`pointer-events-none select-none animate-mandala-slow ${className}`}
      fill="none"
    >
      <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="145" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
      <polygon points="200,30 347,285 53,285" stroke="currentColor" strokeWidth="0.7" />
      <polygon points="200,370 53,115 347,115" stroke="currentColor" strokeWidth="0.7" />
      <polygon points="200,65 317,267 83,267" stroke="currentColor" strokeWidth="0.5" />
      <polygon points="200,335 83,133 317,133" stroke="currentColor" strokeWidth="0.5" />
    </svg>
  );
}
// END OF FILE
