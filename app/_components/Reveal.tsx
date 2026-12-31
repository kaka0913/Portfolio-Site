"use client";

import type { ReactNode } from "react";
import { Card } from "@radix-ui/themes";
import { MotionConfig, motion } from "framer-motion";
import DecryptedText from "@blocks/TextAnimations/DecryptedText/DecryptedText";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const MotionCard = motion.create(Card);

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// 画面に入ったときに一度だけ表示するカード
export function Section({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <MotionCard
        asChild
        className="section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
      >
        <section>{children}</section>
      </MotionCard>
    </MotionConfig>
  );
}

const hoverEffects = {
  shift: { x: 10 },
  zoom: { scale: 1.05 },
};

export function Item({ children, hover }: { children: ReactNode; hover: keyof typeof hoverEffects }) {
  return (
    <motion.li variants={itemVariants} whileHover={hoverEffects[hover]}>
      {children}
    </motion.li>
  );
}

export function AnimatedName({ text }: { text: string }) {
  const reduceMotion = usePrefersReducedMotion();
  if (reduceMotion) return text;

  return (
    <DecryptedText text={text} speed={150} maxIterations={20} animateOn="view" revealDirection="center" />
  );
}
