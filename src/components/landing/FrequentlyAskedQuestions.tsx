"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";

const questions = [
  {
    question: "What is Zyntra?",
    answer:
      "Zyntra is an ecosystem for creators, brands, and communities to connect, collaborate, and grow. Creators can showcase their work, discover opportunities, and share their offerings in one place.",
  },
  {
    question: "How can I earn money on Zyntra?",
    answer:
      "You can turn your skills and creativity into income by offering services, hosting meetings or webinars, selling digital products, and building memberships. You can also explore brand collaboration opportunities.",
  },
  {
    question: "What can I offer to my audience?",
    answer:
      "Create offerings that suit your work, such as personalized services, exclusive meetings, webinars, digital products, or memberships.",
  },
  {
    question: "How can brands work with creators?",
    answer:
      "Brands can discover creators and explore collaboration opportunities through the creator marketplace. Creators can showcase their work and make it easier for brands to learn about them.",
  },
  {
    question: "What tools are available for creators?",
    answer:
      "Zyntra includes creator tools such as a content calendar, a content scheduler, and a customizable bio link and media kit to help organize and showcase your work.",
  },
  {
    question: "Do I need a large audience to get started?",
    answer:
      "You can start by setting up your creator presence, sharing your work, and creating offerings that fit your skills. Use your Zyntra profile to help people discover what you do.",
  },
  {
    question: "How do I get started?",
    answer:
      "Create your Zyntra account, set up your profile, and start exploring the tools and opportunities that fit your goals as a creator or brand.",
  },
];

const questionMarks = [
  {
    side: "left",
    position: "left-[20%] top-[12%]",
    size: "text-5xl sm:text-6xl",
  },
  {
    side: "right",
    position: "right-[20%] top-[20%]",
    size: "text-5xl sm:text-6xl",
  },
  {
    side: "left",
    position: "left-[24%] top-[43%]",
    size: "text-4xl sm:text-5xl",
  },
  {
    side: "right",
    position: "right-[16%] top-[58%]",
    size: "text-6xl sm:text-7xl",
  },
  {
    side: "left",
    position: "bottom-[10%] left-[25%]",
    size: "text-4xl sm:text-5xl",
  },
  {
    side: "right",
    position: "bottom-[13%] right-[26%]",
    size: "text-5xl sm:text-6xl",
  },
] as const;

const QuestionMark = ({
  side,
  position,
  size,
  scrollProgress,
  reduceMotion,
}: {
  side: "left" | "right";
  position: string;
  size: string;
  scrollProgress: MotionValue<number>;
  reduceMotion: boolean;
}) => {
  const horizontalOffset = useTransform(
    scrollProgress,
    [0, 1],
    side === "left" ? [0, -120] : [0, 120],
  );
  const scale = useTransform(scrollProgress, [0, 1], [1, 1.55]);

  return (
    <motion.span
      aria-hidden="true"
      className={`absolute ${position} ${size} font-bold text-white/4 blur-[2px]`}
      style={{
        x: reduceMotion ? 0 : horizontalOffset,
        scale: reduceMotion ? 1 : scale,
      }}
    >
      ?
    </motion.span>
  );
};

const FrequentlyAskedQuestions = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const toggleQuestion = (index: number) => {
    setOpenQuestion((current) => (current === index ? null : index));
  };

  return (
    <motion.section
      ref={sectionRef}
      className="relative isolate min-h-svh overflow-hidden bg-[#0E0E0E] px-4 py-20 text-white sm:px-6 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {questionMarks.map((mark, index) => (
          <QuestionMark
            key={index}
            {...mark}
            scrollProgress={scrollYProgress}
            reduceMotion={Boolean(reduceMotion)}
          />
        ))}
      </div>

      <motion.div
        className="relative mx-auto flex w-full max-w-2xl flex-col items-center"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.header
          className="mb-10 text-center sm:mb-12"
          variants={{
            hidden: {
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 42,
            },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: reduceMotion ? 0 : 0.5,
                ease: "easeInOut",
              },
            },
          }}
        >
          <p className="text-lg font-semibold text-zinc-300 sm:text-xl">
            Frequently asked questions
          </p>
          <h2 className="text-4xl font-black italic leading-tight tracking-tight text-white sm:text-5xl">
            What you should know
          </h2>
        </motion.header>

        <motion.div
          className="w-full space-y-2.5"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {questions.map(({ question, answer }, index) => {
            const isOpen = openQuestion === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.div
                key={question}
                layout
                transition={{
                  layout: {
                    duration: reduceMotion ? 0 : 0.3,
                    ease: "easeInOut",
                  },
                }}
                variants={{
                  hidden: {
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 32,
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: reduceMotion ? 0 : 0.5,
                      ease: "easeInOut",
                    },
                  },
                }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-transparent bg-[#2b2b2b]"
                    : "border-white/[0.07] bg-[#1a1a1a]"
                }`}
              >
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-zinc-200 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/60 sm:px-6 sm:py-[18px] sm:text-base"
                >
                  <span>{question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.25,
                      ease: "easeInOut",
                    }}
                  >
                    <ChevronDown
                      aria-hidden="true"
                      className="size-4 shrink-0 text-zinc-300"
                    />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={answerId}
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                        ease: "easeInOut",
                      }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-zinc-300 sm:px-6 sm:pb-6 sm:text-[15px]">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default FrequentlyAskedQuestions;
