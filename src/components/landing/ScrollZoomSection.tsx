"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function ScrollZoomSection({
  children,
}: {
  children: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [mobileMargin, setMobileMargin] = useState(false);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const updateMobileMargin = () => setMobileMargin(mediaQuery.matches);

    updateMobileMargin();
    mediaQuery.addEventListener("change", updateMobileMargin);
    return () => mediaQuery.removeEventListener("change", updateMobileMargin);
  }, []);

  const margin = useTransform(scrollYProgress, [0, 0.95], [mobileMargin ? 20 : 80, 0]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.95], [32, 0]);

  return (
    <motion.section
      ref={sectionRef}
      className="lg:h-svh h-auto bg-[#0E0E0E] text-white"
      style={{
        marginInline: shouldReduceMotion ? 0 : margin,
        borderTopLeftRadius: shouldReduceMotion ? 0 : borderRadius,
        borderTopRightRadius: shouldReduceMotion ? 0 : borderRadius,
      }}
    >
      {children}
    </motion.section>
  );
}
