"use client";
import { GlassPhoneDuo } from "@/components/glassyui/glass-phone-duo";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function DuoSection() {
  const [open, setOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const previousScrollY = useRef(0);

  useEffect(() => {
    previousScrollY.current = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const section = sectionRef.current;

      if (section && currentScrollY !== previousScrollY.current) {
        const scrollingDown = currentScrollY > previousScrollY.current;
        const scrollingUp = currentScrollY < previousScrollY.current;
        const bounds = section.getBoundingClientRect();
        const visibleHeight = Math.max(
          0,
          Math.min(bounds.bottom, window.innerHeight) - Math.max(bounds.top, 0),
        );
        const sectionVisible =
          bounds.height > 0 && visibleHeight / bounds.height >= 0.6;

        if (sectionVisible) {
          if (scrollingDown) setOpen(true);
          if (scrollingUp) setOpen(false);
        }
        previousScrollY.current = currentScrollY;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="relative w-full">
        <div ref={sectionRef} className="z-0 relative flex justify-center items-center  w-full">
          
          <motion.h3
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="md:w-full md:px-0 sm:text-5xl z-10 text-center text-4xl md:text-[5vw] lg:text-[4vw] text-black font-extrabold absolute top-[-10vw] md:top-[2vw] "
          >
            Manage Everything from One Dashboard
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeInOut" }}
            className="w-full max-w-7xl"
          >
            <GlassPhoneDuo
              className="w-full max-w-7xl"
              open={open}
              finish="star-white"
              screenSrc="/landing/openDuo.png"
              coverSrc="/landing/closeDuo.png"
            />
          </motion.div>
           
        </div>
       
      </div>
    </>
  );
}
