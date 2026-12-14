"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  /* Gate on a real hover-capable pointer rather than screen width */
  const hasFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (!hasFinePointer) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    // Event delegation: works across route changes, modals, and dynamic components without memory leaks
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select, [role='button'], [data-cursor-hover]")) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasFinePointer, cursorX, cursorY, isVisible]);

  if (!hasFinePointer) return null;

  return (
    <motion.div
      style={{
        translateX: smoothX,
        translateY: smoothY,
      }}
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        scale: isHovered ? 1.25 : 1,
      }}
      transition={{ opacity: { duration: 0.15 }, scale: { duration: 0.15 } }}
      className={`fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[100] flex items-center justify-center transition-colors duration-200 ${
        isHovered 
          ? "border border-foreground/20 bg-foreground/10 backdrop-blur-[1px]" 
          : "border border-foreground/30 bg-transparent"
      }`}
    >
      <motion.div 
        animate={{ scale: isHovered ? 0 : 1 }}
        transition={{ duration: 0.15 }}
        className="w-1 h-1 bg-foreground rounded-full"
      />
    </motion.div>
  );
}
