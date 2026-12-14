"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Dir = "up" | "down" | "left" | "right" | "none" | "scale";

const offset = (dir: Dir, d: number) => {
  switch (dir) {
    case "up": return { y: d };
    case "down": return { y: -d };
    case "left": return { x: d };
    case "right": return { x: -d };
    case "scale": return { scale: 0.92 };
    default: return {};
  }
};

export function Reveal({
  children, dir = "up", delay = 0, distance = 40, duration = 0.9, className = "", once = true, as = "div",
}: {
  children: ReactNode; dir?: Dir; delay?: number; distance?: number; duration?: number; className?: string; once?: boolean; as?: "div" | "li" | "span" | "section" | "article";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, filter: "blur(6px)", ...offset(dir, distance) }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0, scale: 1 }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </M>
  );
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});
const item = (dir: Dir, distance: number): Variants => ({
  hidden: { opacity: 0, ...offset(dir, distance) },
  show: { opacity: 1, x: 0, y: 0, scale: 1, transition: { duration: 0.8, ease } },
});

export function Stagger({
  children, className = "", stagger = 0.09, delay = 0,
}: { children: ReactNode; className?: string; stagger?: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={container(stagger, delay)}
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children, className = "", dir = "up", distance = 36,
}: { children: ReactNode; className?: string; dir?: Dir; distance?: number }) {
  return (
    <motion.div className={className} variants={item(dir, distance)}>
      {children}
    </motion.div>
  );
}
