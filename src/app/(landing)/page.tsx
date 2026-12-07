"use client";

import HeroSection from "@/components/landing/HeroSection";
import Flowing from "@/components/landing/Flowing";
import FreeTools from "@/components/landing/FreeTools";
import { BackgroundBlue } from "@/components/landing/ui/Background-blue";
import Card from "@/components/landing/Card";
import { ScrollZoomSection } from "@/components/landing/ScrollZoomSection";
import LovedByCreators from "@/components/landing/LovedByCreators";
import FrequentlyAskedQuestions from "@/components/landing/FrequentlyAskedQuestions";
import CreatorCtaBanner from "@/components/landing/CreatorCtaBanner";
import Footer from "@/components/landing/Footer";

const HomePage = () => {
  return (
    <>
      <div className="h-dvh">
        <HeroSection />
      </div>

      <div>
        <Card />
      </div>

      {/* Flowing Section */}
      <ScrollZoomSection>
        <div className="flex flex-col justify-center h-full">
          <div className="flex flex-col items-center justify-center lg:px-[10vw] px-2 mt-[10vh] mb-5">
            <h1 className="lg:text-6xl text-4xl font-bold text-center">
              Monetize Your Creativity, Your Way
            </h1>
            <p className="text-center lg:text-lg text-md mt-4 text-gray-400 lg:px-10">
              Turn your skills, knowledge, and creativity into valuable
              offerings. Host exclusive meetings and webinars, sell digital
              products, offer personalized packages, and build recurring income
              through memberships—all in one place.
            </p>
          </div>

          <Flowing />
        </div>
      </ScrollZoomSection>

      {/* Free Tools Section */}
      <div className="relative isolate min-h-dvh text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <BackgroundBlue />
        </div>

        <div className="relative z-10 flex min-h-dvh flex-col">
          <FreeTools />
        </div>
      </div>

      <LovedByCreators />

      {/* Frequently Asked Questions */}
      <FrequentlyAskedQuestions />


      {/* Footer Section  */}
      <CreatorCtaBanner />

      <Footer
        name="Zyntra"
        year={2026}
        description="One ecosystem for creators, brands, and communities to connect, collaborate, and grow."
        className="border-t border-white/10 bg-[#101010] text-white"
        columns={[
          {
            title: "Explore",
            links: [
              { label: "Home", href: "/" },
              { label: "About", href: "/about" },
              { label: "Pricing", href: "/prices" },
            ],
          },
          {
            title: "Community",
            links: [
              { label: "Creators", href: "/" },
              { label: "Users", href: "/user" },
              { label: "Brands", href: "/brand" },
            ],
          },
          {
            title: "Account",
            links: [
              { label: "Sign up", href: "/auth/signup" },
              { label: "Log in", href: "/auth/login" },
            ],
          },
        ]}
      />

    </>
  );
};

export default HomePage;
