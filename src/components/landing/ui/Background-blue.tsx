import { cn } from "@/lib/utils";

export const BackgroundBlue = ({ reverse = false }: { reverse?: boolean }) => {
  return (
    <div className={cn("relative h-full w-full")}>
      {/* Background Pattern */}
      <div
        className={cn(
          "absolute inset-0 h-full w-full",
          reverse
            ? "[background:radial-gradient(125%_125%_at_50%_90%,#0E0E0E_40%,#00024A_100%)]"
            : "[background:radial-gradient(125%_125%_at_50%_10%,#0E0E0E_40%,#00024A_100%)]",
        )}
      />
    </div>
  );
};
