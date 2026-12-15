import type { LucideIcon } from "lucide-react";
import { SearchX, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type EmptyStateTone = "emerald" | "amber" | "sky" | "violet" | "rose";

const toneStyles: Record<
  EmptyStateTone,
  { blob: string; ring: string; icon: string; dot: string; frame: string }
> = {
  emerald: {
    blob: "bg-emerald-100",
    ring: "border-emerald-200",
    icon: "text-emerald-600",
    dot: "bg-emerald-300",
    frame: "from-emerald-50/80",
  },
  amber: {
    blob: "bg-amber-100",
    ring: "border-amber-200",
    icon: "text-amber-600",
    dot: "bg-amber-300",
    frame: "from-amber-50/80",
  },
  sky: {
    blob: "bg-sky-100",
    ring: "border-sky-200",
    icon: "text-sky-600",
    dot: "bg-sky-300",
    frame: "from-sky-50/80",
  },
  violet: {
    blob: "bg-violet-100",
    ring: "border-violet-200",
    icon: "text-violet-600",
    dot: "bg-violet-300",
    frame: "from-violet-50/80",
  },
  rose: {
    blob: "bg-rose-100",
    ring: "border-rose-200",
    icon: "text-rose-600",
    dot: "bg-rose-300",
    frame: "from-rose-50/80",
  },
};

/**
 * Friendly empty state: soft pastel blob illustration with the context icon,
 * a Bangla heading, one helpful line and an optional call to action.
 * Use `framed` inside cards/widgets; leave it off inside table cells.
 * `compact` suits small widgets (watchlists, side panels).
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  tone = "emerald",
  compact = false,
  framed = false,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  tone?: EmptyStateTone;
  compact?: boolean;
  framed?: boolean;
  className?: string;
}) {
  const styles = toneStyles[tone];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 text-center",
        compact ? "py-6" : "py-10",
        framed &&
          cn(
            "rounded-2xl border border-dashed border-border bg-gradient-to-b to-transparent",
            styles.frame
          ),
        className
      )}
    >
      {/* Illustration: pastel blob + dashed ring + icon medallion */}
      <div
        aria-hidden
        className={cn("relative", compact ? "h-20 w-20" : "h-24 w-24")}
      >
        <div
          className={cn(
            "absolute inset-0 rotate-6 rounded-[38%_62%_55%_45%/45%_40%_60%_55%]",
            styles.blob
          )}
        />
        <div
          className={cn(
            "absolute inset-1.5 -rotate-3 rounded-full border-2 border-dashed",
            styles.ring
          )}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-card shadow-md ring-1 ring-border/60">
            <Icon className={cn("h-7 w-7", styles.icon)} strokeWidth={1.75} />
          </span>
        </div>
        <span
          className={cn(
            "absolute -right-0.5 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-card shadow-sm ring-1 ring-border/60",
            styles.icon
          )}
        >
          <Sparkles className="h-3.5 w-3.5" />
        </span>
        <span
          className={cn("absolute bottom-2 left-0 h-2 w-2 rounded-full", styles.dot)}
        />
        <span
          className={cn(
            "absolute bottom-0.5 right-3 h-1.5 w-1.5 rounded-full opacity-70",
            styles.dot
          )}
        />
      </div>

      <h3
        className={cn(
          "mt-4 font-semibold text-foreground",
          compact ? "text-[15px]" : "text-base"
        )}
      >
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/**
 * Search/filter returned nothing — distinct from "no data yet":
 * explains the search missed and offers to clear it.
 */
export function SearchEmptyState({
  query,
  noun,
  onClear,
  compact = false,
}: {
  query: string;
  /** What was searched, e.g. "পণ্য" */
  noun: string;
  onClear: () => void;
  compact?: boolean;
}) {
  return (
    <EmptyState
      icon={SearchX}
      tone="sky"
      compact={compact}
      title="খুঁজে পাওয়া যায়নি"
      description={
        query.trim()
          ? `“${query.trim()}” দিয়ে কোনো ${noun} মিললো না। বানানটা দেখে আবার চেষ্টা করুন, অথবা search মুছে সব দেখুন।`
          : `এই filter-এ কোনো ${noun} নেই। filter বদলে আবার দেখুন।`
      }
      action={
        <Button variant="outline" onClick={onClear}>
          Search মুছে সব দেখুন
        </Button>
      }
    />
  );
}
