import { cn } from "@/lib/utils";

export const BackgroundBlue = () => {
  return (
    <div className={cn("relative h-full w-full")}>
      {/* Background Pattern */}
      <div className="absolute inset-0 h-full w-full [background:radial-gradient(125%_125%_at_50%_10%,#0E0E0E_40%,#00024A_100%)]" />
    </div>
  );
};
