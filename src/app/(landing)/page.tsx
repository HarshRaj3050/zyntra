import { DuoSection } from "@/components/landing/DuoSection";
import HeroSection from "@/components/landing/HeroSection";
import Flowing from "@/components/landing/Flowing";
import FreeTools from "@/components/landing/FreeTools";
import { BackgroundBlue } from "@/components/landing/ui/Background-blue";
import ShaderBackground from "@/components/landing/ui/ShaderBackground";

const HomePage = () => {
  return (
    <>
      <div className="h-dvh">
        <HeroSection />
      </div>

      {/* Duo Section */}
      <div className="relative isolate lg:h-dvh h-auto overflow-hidden">
        <ShaderBackground className="absolute inset-0 z-0" />
        <div className="relative z-10 flex h-auto lg:h-full w-full lg:flex-row flex-col-reverse">
          <div className="flex w-full lg:w-[60%]">
            <DuoSection />
          </div>
          <div className="flex h-full w-full lg:w-[40%] pt-10 lg:pt-0 flex-col items-center justify-center">
            <h2 className="mb-4 w-full text-center text-5xl font-bold text-white">
              Why Choose Zyntra?
            </h2>
            <h3 className="mb-3 text-lg text-white">
              There are multiple ways to generate income.
            </h3>
            <Flowing className="z-10 w-full" />
          </div>
        </div>
      </div>

      {/* Free Tools Section */}
      <div className="lg:h-dvh h-auto bg-[#0E0E0E] text-white ">
        <FreeTools/>
      </div>

      <div className="relative isolate min-h-screen lg:min-h-0 lg:h-dvh overflow-hidden text-white">
        <div className="absolute inset-0">
          <BackgroundBlue />
        </div>
        <div className="relative z-10">.</div>
      </div>
    </>
  );
};

export default HomePage;
