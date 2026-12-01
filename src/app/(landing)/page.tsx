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
      <div className="relative isolate lg:h-auto h-auto overflow-hidden ">
        <ShaderBackground className="absolute inset-0 z-0" />
        <div className="lg:h-dvh h-[74vw] mt-0"></div>
        <div className="absolute top-[70%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 flex w-full lg:w-full justify-center">
          
          <DuoSection />
        </div>
      </div>

      {/* Free Tools Section */}
      <div className="lg:h-dvh h-auto bg-[#0E0E0E] text-white ">
        <FreeTools />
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
