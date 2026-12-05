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
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#2563eb] via-[#60a5fa] to-[#38bdf8] origin-left z-[90]"
      style={{ scaleX }}
    />
  );
}
