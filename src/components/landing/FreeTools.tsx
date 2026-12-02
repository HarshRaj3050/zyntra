"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  ContactRound,
} from "lucide-react";
import { Tabs } from "radix-ui";

import { Button } from "@/components/ui/button";

interface TabContent {
  title: string;
  description: string;
  buttonText: string;
  imageSrc: string;
  imageAlt: string;
}

interface Tab {
  value: string;
  icon: React.ReactNode;
  label: string;
  mobileLabel?: string;
  content: TabContent;
}

interface Feature108Props {
  heading?: string;
  description?: string;
  tabs?: Tab[];
}

const MediaKitPreview = () => (
  <div
    aria-hidden="true"
    className="grid h-full w-full grid-cols-1 gap-2 bg-neutral-300 p-2 text-[7px] text-neutral-800 sm:grid-cols-[minmax(0,1.5fr)_minmax(0,0.9fr)] sm:gap-3 sm:p-3 sm:text-[8px]"
  >
    <div className="flex min-w-0 flex-col rounded-md bg-white p-2 sm:p-3">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-2 font-semibold tracking-wide">
        <span>CREATOR CASE STUDIES</span>
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">
          LIVE
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-3 gap-1.5 py-2 sm:gap-2">
        {[
          ["Counter-Strike 2", "from-orange-300 to-rose-700"],
          ["Dota 2", "from-sky-300 to-indigo-800"],
          ["Minecraft", "from-amber-200 to-emerald-700"],
        ].map(([title, color]) => (
          <div
            key={title}
            className="flex min-w-0 flex-col overflow-hidden rounded border border-neutral-200"
          >
            <div className={`min-h-0 flex-1 bg-gradient-to-br ${color}`} />
            <div className="truncate px-1 py-1 text-center font-semibold">
              {title}
            </div>
            <div className="px-1 pb-1 text-center text-neutral-500">
              VIEW DETAILS
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {[
          ["3.1M", "views generated"],
          ["270", "videos submitted"],
          ["88", "campaigns joined"],
          ["Top 3%", "creator ranking"],
        ].map(([value, label]) => (
          <div
            key={label}
            className="rounded border border-neutral-200 px-1.5 py-1.5 sm:px-2"
          >
            <span className="font-bold">{value}</span>{" "}
            <span className="text-neutral-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="hidden min-w-0 flex-col gap-2 rounded-md bg-neutral-950 p-2 text-white sm:flex sm:p-3">
      <div className="rounded bg-neutral-900 px-2 py-2 font-semibold">
        Socials
      </div>
      <div className="flex flex-1 flex-col gap-1.5 rounded bg-neutral-900 p-2">
        <div className="font-semibold">Jestr Collabs &amp; Case Studies</div>
        {["Counter-Strike 2", "Dota 2", "Minecraft"].map((title) => (
          <div
            key={title}
            className="truncate rounded bg-neutral-800 px-2 py-2 text-white/75"
          >
            {title}
          </div>
        ))}
      </div>
      <div className="rounded bg-neutral-900 px-2 py-2 text-white/60">
        Accomplishments
      </div>
    </div>
  </div>
);

const FreeTools = ({
  heading = "Access Free Creator Tools",
  description = "Upgrade your workflow",
  tabs = [
    {
      value: "tab-1",
      icon: <CalendarDays className="size-4 shrink-0" />,
      label: "Content Calendar",
      mobileLabel: "Calendar",
      content: {
        title: "Plan your content and stay consistent.",
        description:
          "Organize your ideas, plan upcoming posts, and keep your creator workflow moving with an easy-to-use content calendar.",
        buttonText: "Learn more",
        imageSrc: "/images/landing/free-tools-image1.jpg",
        imageAlt: "Person using a virtual reality headset",
      },
    },
    {
      value: "tab-2",
      icon: <ContactRound className="size-4 shrink-0" />,
      label: "Link in Bio + Mediakits",
      mobileLabel: "Mediakits",
      content: {
        title: "Link in Bio + Mediakits",
        description:
          "Share your creator stats, case studies, referral links, sponsorships, and more using a custom bio-link + mediakit. Highlight your work and showcase your achievements across platforms.",
        buttonText: "Learn more",
        imageSrc:
          "https://cdn.21st.dev/assets/mirror/92/929dbce1e0592e7bf103c43fb59c7705aa4bd9a3f856f06b6ebae302c84cea2e.svg",
        imageAlt: "Preview of a creator media kit",
      },
    },
    {
      value: "tab-3",
      icon: <CalendarClock className="size-4 shrink-0" />,
      label: "Content Scheduler",
      mobileLabel: "Scheduler",
      content: {
        title: "Keep your content on schedule.",
        description:
          "Schedule your posts ahead of time, manage your publishing workflow, and make it easier to show up consistently for your audience.",
        buttonText: "Learn more",
        imageSrc:
          "https://cdn.21st.dev/assets/mirror/a5/a5e2593d6262250b9894916a2af42951494a004c12408d3883da62b2149c4e1d.svg",
        imageAlt: "Preview of a content scheduling tool",
      },
    },
  ],
}: Feature108Props) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="min-h-full w-full bg-[#0d0d0d] px-4 pt-24 pb-20 text-white sm:px-8 sm:py-14 lg:px-[6.4vw] lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col items-start gap-1">
          <h2 className="text-lg font-semibold text-white/85 sm:text-2xl">
            {heading}
          </h2>
          <p className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold italic leading-[1.05] tracking-tight text-white">
            {description}
          </p>
        </div>
        <Tabs.Root
          defaultValue={tabs[1]?.value ?? tabs[0]?.value}
          className="mt-8 sm:mt-10"
        >
          <Tabs.List
            aria-label="Free creator tools"
            className="flex w-full items-stretch justify-between gap-1 border-b border-white/10 sm:justify-start sm:gap-6"
          >
            {tabs.map((tab) => (
              <Tabs.Trigger
                key={tab.value}
                value={tab.value}
                className="group flex min-w-0 flex-1 flex-col items-center justify-center gap-2 border-x-0 border-t-0 border-b-2 border-transparent px-1 py-3 text-center text-xs font-semibold leading-tight text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white data-[state=active]:border-b-white data-[state=active]:text-white sm:min-w-max sm:flex-none sm:flex-row sm:gap-3 sm:px-3 sm:py-4 sm:text-left sm:text-base"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white/60 transition-colors group-data-[state=active]:border-white group-data-[state=active]:bg-white group-data-[state=active]:text-black sm:size-10">
                  {tab.icon}
                </span>
                <span className="sm:hidden">{tab.mobileLabel ?? tab.label}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="mt-6 sm:mt-8">
            {tabs.map((tab) => (
              <Tabs.Content
                key={tab.value}
                value={tab.value}
                className="focus-visible:outline-none"
              >
                <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14 xl:gap-20">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="flex flex-col items-start gap-4 sm:gap-5"
                  >
                    <h3 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                      {tab.content.title}
                    </h3>
                    <p className="max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
                      {tab.content.description}
                    </p>
                    <Button
                      className="mt-1 h-12 rounded-xl bg-white px-6 text-base font-semibold text-black hover:bg-white/85"
                      size="lg"
                    >
                      {tab.content.buttonText}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Button>
                  </motion.div>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:aspect-[16/10] lg:aspect-[2/1]">
                    {tab.value === "tab-2" ? (
                      <MediaKitPreview />
                    ) : (
                      <img
                        src={tab.content.imageSrc}
                        alt={tab.content.imageAlt}
                        className="block h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </motion.section>
  );
};

export default FreeTools;
