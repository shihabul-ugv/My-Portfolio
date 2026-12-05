"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ProjectReadingBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#d82a21] via-[#f57468] to-[#ff7d4e] origin-left z-[90]"
      style={{ scaleX }}
    />
  );
}
