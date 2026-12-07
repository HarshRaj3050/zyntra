"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const CreatorCtaBanner = () => {
  return (
    <div className="bg-[#0E0E0E]">
    <motion.section
      className="bg-[#0E0E0E] px-4 py-16 text-white sm:px-8 sm:py-40"
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      <div className="relative mx-auto flex min-h-70 w-full max-w-7xl items-center justify-center overflow-hidden rounded-3xl shadow-[0_0_70px_rgba(255,255,255,0.02)] sm:min-h-[335px]">
        <Image
          src="/images/landing/free-tools-image1.jpg"
          alt=""
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-black/80 via-black/65 to-black/80"
        />

        <div className="relative z-10 flex flex-col items-center px-5 text-center">
          <p className="text-lg font-semibold text-zinc-200 sm:text-xl">
            Follow Your Passion
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Become a Creator
          </h2>
          <Link
            href="/auth/signup"
            className="mt-7 flex min-h-12 w-full max-w-xs items-center justify-center rounded-xl bg-white px-8 font-semibold text-neutral-950 transition-colors hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-[360px]"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </motion.section>
    </div>
  );
};

export default CreatorCtaBanner;
