"use client";

import { motion } from "framer-motion";
import { BackgroundBlue } from "@/components/landing/ui/Background-blue";
import { Stagger } from "@/components/landing/Stagger";

const revealFromBottom = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const revealInSequence = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.6 },
  },
};

const LovedByCreators = () => {
  return (
    <section className="relative isolate min-h-svh text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <BackgroundBlue reverse />
      </div>

      <motion.div
        className="relative z-10 flex min-h-svh h-auto w-full flex-col items-center justify-center sm:mt-20 2xl:mt-0"
        variants={revealInSequence}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <motion.div
          className="flex w-full flex-col items-center justify-center gap-1 text-center"
          variants={revealFromBottom}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-2xl font-bold tracking-tight text-zinc-300 sm:text-3xl lg:mt-10">
            Loved by Creators:
          </h2>
          <p className="text-5xl font-black italic leading-tight tracking-tight text-white sm:text-6xl">
            What they say
          </p>
        </motion.div>

        <motion.div
          className="w-full"
          variants={revealFromBottom}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Stagger />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default LovedByCreators;
