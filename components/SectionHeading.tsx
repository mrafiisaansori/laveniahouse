import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  light?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-4 inline-flex rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em]",
          light
            ? "border-slate-300/70 bg-white text-slate-700"
            : "border-white/12 bg-white/6 text-cyan-200",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-4xl leading-tight md:text-5xl",
          light ? "text-slate-950" : "text-white",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-4 text-base leading-8 md:text-lg",
          light ? "text-slate-600" : "text-slate-300",
        )}
      >
        {description}
      </p>
    </div>
  );
}
