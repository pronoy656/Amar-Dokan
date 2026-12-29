import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Amar Dokan landing — warm cream + pastel (yellow / lime /        */
/*  lavender), rounded cards, handwritten annotations.               */
/*  All copy is honest: no invented ratings, testimonials or logos.  */
/* ------------------------------------------------------------------ */

export const handwriting =
  "[font-family:'Segoe_Print','Bradley_Hand',var(--font-hind-siliguri),cursive]";

export function Annotation({
  children,
  className,
  flip = false,
  up = false,
}: {
  children: React.ReactNode;
  className?: string;
  flip?: boolean;
  up?: boolean;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 hidden select-none lg:block",
        className,
      )}
      aria-hidden
    >
      {!up && (
        <p
          className={cn(
            handwriting,
            "max-w-[150px] -rotate-6 text-[15px] leading-snug font-semibold text-neutral-800",
          )}
        >
          {children}
        </p>
      )}
      <svg
        width="52"
        height="40"
        viewBox="0 0 44 34"
        fill="none"
        className={cn(
          "text-neutral-800",
          !up && "mt-1",
          flip && "-scale-x-100",
          up && "-scale-y-100",
          up && flip && "scale-x-[-1]",
        )}
      >
        <path
          d="M4 3C16 16 28 24 38 26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M31 20L39 27L30 29"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {up && (
        <p
          className={cn(
            handwriting,
            "mt-1 max-w-[150px] -rotate-6 text-[15px] leading-snug font-semibold text-neutral-800",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}

export function SectionHeading({
  title,
  sub,
  center = true,
}: {
  title: React.ReactNode;
  sub: string;
  center?: boolean;
}) {
  return (
    <div data-reveal className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <h2 className="text-3xl leading-snug font-extrabold text-neutral-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3.5 text-base leading-[1.75] font-medium text-neutral-600 sm:text-[17px]">
        {sub}
      </p>
    </div>
  );
}

/* ------------------------- dashboard mock ------------------------- */
