"use client";

import { motion, useScroll } from "framer-motion";

export function ArticleReadingProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] bg-[rgba(244,243,239,0.14)] z-50 rounded-none">
      <motion.div
        style={{ scaleX: scrollYProgress, transformOrigin: "0%" }}
        className="h-full bg-[#E63216] rounded-none"
      />
    </div>
  );
}
