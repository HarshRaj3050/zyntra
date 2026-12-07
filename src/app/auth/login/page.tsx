import { Suspense } from "react";
import { siteConfig } from "@/config/site"
import { MarqueeDemo } from "@/components/auth/ui/marquee-demo";
import { AnimatedShinyText } from "@/components/auth/ui/animated-shiny-text";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoginForm } from "@/components/auth/login-form";

type LoginPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <div className="grid min-h-svh lg:h-svh lg:overflow-hidden lg:grid-cols-[45%_55%]">
      {/* Left Side */}
      <div className="flex min-h-svh flex-col gap-4 p-6 md:p-10 scrollbar-hide bg-[#FAF9F6] lg:h-full lg:min-h-0 lg:overflow-y-auto">
        <div className="flex justify-center gap-2 md:justify-start">
          <a
            href={siteConfig.url}
            className="flex items-center gap-1.5 font-medium text-black"
          >
            <div className="flex size-7 items-center justify-center rounded-md">
              <img src="/TalenzoX_logo.png" alt="logo" width={35} />
            </div>
            <span className="text-[17px]">{siteConfig.name}</span>
          </a>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <Suspense
              fallback={
                <p className="text-center text-sm text-muted-foreground">
                  Loading sign in...
                </p>
              }
            >
              <LoginFormContent searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="relative hidden h-svh bg-muted lg:block">
        {/* right box */}
        <div className="relative hidden overflow-hidden lg:block">
          {/* Background */}
          <div className="relative h-svh w-full bg-blue-700">
            <div
              className="absolute inset-0"
              style={{
                background: `
                radial-gradient(ellipse 80% 60% at 70% 20%, rgba(90,70,200,0.85), transparent 70%),
                radial-gradient(ellipse 70% 60% at 20% 80%, rgba(40,120,220,0.75), transparent 70%),
                radial-gradient(ellipse 65% 55% at 60% 65%, rgba(0,180,255,0.55), transparent 70%),
                radial-gradient(ellipse 65% 40% at 50% 60%, rgba(180,60,200,0.45), transparent 70%),
                linear-gradient(180deg, #0f172a 0%, #1e3a8a 100%)
              `,
              }}
            />

            {/* Heading */}
            <div className="absolute left-1/2 top-[32%] w-full -translate-x-1/2 -translate-y-1/2 px-8 ">
              <div className="z-10 flex min-h-30 items-center justify-center">
                <div
                  className={cn(
                    "group rounded-full border border-black/5 bg-neutral-100/30 text-base text-white transition-all ease-in hover:cursor-pointer hover:bg-white/45 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800",
                  )}
                >
                  <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
                    <span className="text-white/80">✨ Introducing {siteConfig.name}</span>
                    <ChevronRight className="ml-1 size-3 text-white/80 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                  </AnimatedShinyText>
                </div>
              </div>

              <div className="w-full flex items-center justify-center mb-4">
                <span>
                  <img src="/TalenzoX_logo_white.png" alt="" width={100} />
                </span>
              </div>

              <h1 className="text-center font-sora text-[58px] font-bold leading-tight tracking-wide text-white/80">
                “Action Today,
                <br />
                <span>Success Tomorrow.”</span>
              </h1>
            </div>

            {/* Bottom Marquee */}
            <div className="absolute bottom-2 w-full">
              <MarqueeDemo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function LoginFormContent({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;
  const errorCode = Array.isArray(error) ? error[0] : error;
  const initialAuthError =
    errorCode === "profile_save"
      ? "Your account is ready, but your profile could not be saved. Please contact support."
      : errorCode === "callback"
        ? "Authentication failed. Please try again."
        : undefined;

  return <LoginForm initialAuthError={initialAuthError} />;
}