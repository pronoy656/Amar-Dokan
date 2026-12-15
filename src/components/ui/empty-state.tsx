import type { LucideIcon } from "lucide-react";
import {
  ChartColumn,
  CreditCard,
  MailCheck,
  PackageCheck,
  PackageOpen,
  PartyPopper,
  Receipt,
  SearchX,
  ShoppingBasket,
  Store,
  Trophy,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type EmptyStateTone = "emerald" | "amber" | "sky" | "violet" | "rose";

export type EmptyIllustration =
  | "shelf"
  | "khata"
  | "receipt"
  | "wallet"
  | "chart"
  | "staff"
  | "mail"
  | "store"
  | "card"
  | "trophy"
  | "basket"
  | "search"
  | "happy";

/* Landing palette — warm cream, pastel yellow / lime / lavender, ink outlines. */
const INK = "#26221C";
const CREAM = "#FFF8E7";
const YELLOW = "#F6D34A";
const LIME = "#A8E063";
const LAVENDER = "#C4B5FD";
const EMERALD = "#047857";
const CORAL = "#F2A49B";
const SKY = "#BFE3F0";

const tagStyles: Record<EmptyStateTone, string> = {
  emerald: "bg-[#A8E063]",
  amber: "bg-[#F6D34A]",
  sky: "bg-[#BFE3F0]",
  violet: "bg-[#C4B5FD]",
  rose: "bg-[#F2A49B]",
};

const handwriting =
  "[font-family:'Segoe_Print','Bradley_Hand',var(--font-hind-siliguri),cursive]";

/** Which drawn scene fits each context icon, so call sites stay unchanged. */
function illustrationForIcon(icon: LucideIcon): EmptyIllustration {
  if (icon === PackageOpen) return "shelf";
  if (icon === Users) return "khata";
  if (icon === Receipt) return "receipt";
  if (icon === Wallet) return "wallet";
  if (icon === ChartColumn) return "chart";
  if (icon === UserPlus) return "staff";
  if (icon === MailCheck) return "mail";
  if (icon === Store) return "store";
  if (icon === CreditCard) return "card";
  if (icon === Trophy) return "trophy";
  if (icon === ShoppingBasket) return "basket";
  if (icon === SearchX) return "search";
  if (icon === PackageCheck || icon === PartyPopper) return "happy";
  return "khata";
}

/* ------------------------------------------------------------------ */
/*  Hand-drawn flat scenes in the landing's cartoon style.             */
/*  Thick ink outlines, flat pastel fills, one small story per scene.  */
/* ------------------------------------------------------------------ */

const stroke = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Ground() {
  return (
    <>
      <ellipse cx="100" cy="128" rx="62" ry="7" fill={INK} opacity="0.08" />
      <path d="M28 128h144" {...stroke} strokeWidth={2.5} strokeDasharray="1 7" />
    </>
  );
}

function ShelfScene() {
  return (
    <>
      <Ground />
      {/* empty shop shelf, one price tag still hanging */}
      <path d="M48 30v92M152 30v92" {...stroke} />
      <path d="M40 58h120M40 92h120M40 122h120" {...stroke} />
      <path d="M40 58l8-14h104l8 14" fill={YELLOW} {...stroke} />
      {/* lone small box left behind */}
      <path d="M58 92V76h24v16" fill={LAVENDER} {...stroke} />
      <path d="M58 76l6-7h24l-6 7M82 76l6-7" fill="#DCD2FE" {...stroke} />
      {/* hanging price tag */}
      <path d="M126 92v10" {...stroke} strokeWidth={2} />
      <g transform="rotate(10 126 112)">
        <path
          d="M112 102h28v18l-14 8-14-8z"
          fill={CREAM}
          {...stroke}
          strokeWidth={2.5}
        />
        <circle cx="126" cy="108" r="2.5" fill={INK} />
        <path d="M119 117h14" {...stroke} strokeWidth={2} />
      </g>
      {/* dust dots where products used to sit */}
      <circle cx="104" cy="86" r="2" fill={INK} opacity="0.35" />
      <circle cx="118" cy="86" r="2" fill={INK} opacity="0.35" />
      <circle cx="132" cy="86" r="2" fill={INK} opacity="0.35" />
    </>
  );
}

function KhataScene() {
  return (
    <>
      <Ground />
      {/* red-margin khata notebook, first page still blank */}
      <g transform="rotate(-3 100 80)">
        <rect x="58" y="26" width="84" height="102" rx="7" fill={CREAM} {...stroke} />
        <path d="M58 26h14v102H58z" fill={CORAL} {...stroke} />
        <path d="M86 26v102" stroke="#E4572E" strokeWidth={2} />
        {[48, 66, 84, 102].map((y) => (
          <path key={y} d={`M92 ${y}h40`} stroke={INK} strokeWidth={2} opacity="0.28" strokeLinecap="round" />
        ))}
        {/* spiral rings */}
        {[40, 58, 76, 94, 112].map((y) => (
          <circle key={y} cx="65" cy={y} r="4" fill="none" {...stroke} strokeWidth={2.5} />
        ))}
        {/* pencil waiting on the page */}
        <g transform="rotate(24 128 104)">
          <rect x="122" y="76" width="11" height="42" rx="2" fill={YELLOW} {...stroke} strokeWidth={2.5} />
          <path d="M122 118l5.5 12 5.5-12" fill="#F3D9B8" {...stroke} strokeWidth={2.5} />
          <path d="M125.5 124h4l-2 6z" fill={INK} />
        </g>
      </g>
    </>
  );
}

function ReceiptScene() {
  return (
    <>
      <Ground />
      {/* receipt roll with a blank first bill */}
      <circle cx="100" cy="34" r="13" fill={LAVENDER} {...stroke} />
      <circle cx="100" cy="34" r="5" fill={CREAM} {...stroke} strokeWidth={2.5} />
      <path
        d="M72 34h56v84l-7-6-7 6-7-6-7 6-7-6-7 6-7-6-7 6z"
        fill={CREAM}
        {...stroke}
      />
      <text
        x="100"
        y="66"
        textAnchor="middle"
        fontSize="23"
        fontWeight="800"
        fill={EMERALD}
        fontFamily="var(--font-hind-siliguri), sans-serif"
      >
        ৳
      </text>
      {[78, 92].map((y) => (
        <path key={y} d={`M84 ${y}h32`} stroke={INK} strokeWidth={2.5} opacity="0.3" strokeLinecap="round" strokeDasharray="4 5" />
      ))}
      <path d="M84 106h20" {...stroke} strokeWidth={2.5} />
    </>
  );
}

function WalletScene() {
  return (
    <>
      <Ground />
      {/* wallet with notes peeking out, nothing spent yet */}
      <g transform="rotate(-6 84 52)">
        <rect x="66" y="26" width="38" height="24" rx="3" fill={LIME} {...stroke} strokeWidth={2.5} />
        <circle cx="85" cy="38" r="6" fill={CREAM} {...stroke} strokeWidth={2} />
      </g>
      <g transform="rotate(8 118 50)">
        <rect x="100" y="24" width="38" height="24" rx="3" fill={YELLOW} {...stroke} strokeWidth={2.5} />
        <circle cx="119" cy="36" r="6" fill={CREAM} {...stroke} strokeWidth={2} />
      </g>
      <rect x="48" y="52" width="104" height="66" rx="12" fill={EMERALD} {...stroke} />
      <path d="M48 68h104" {...stroke} strokeWidth={2.5} opacity="0.55" />
      <rect x="112" y="80" width="40" height="24" rx="8" fill="#065F46" {...stroke} strokeWidth={2.5} />
      <circle cx="124" cy="92" r="4.5" fill={YELLOW} {...stroke} strokeWidth={2} />
    </>
  );
}

function ChartScene() {
  return (
    <>
      <Ground />
      {/* axes waiting for the first bar */}
      <path d="M52 26v96h100" {...stroke} />
      {[48, 72, 96].map((y) => (
        <path key={y} d={`M52 ${y}h100`} stroke={INK} strokeWidth={2} opacity="0.18" strokeDasharray="3 6" />
      ))}
      {/* ghost bars */}
      <rect x="66" y="88" width="18" height="34" rx="3" fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="5 5" opacity="0.55" />
      <rect x="94" y="64" width="18" height="58" rx="3" fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="5 5" opacity="0.55" />
      <rect x="122" y="40" width="18" height="82" rx="3" fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="5 5" opacity="0.55" />
      {/* one tiny real bar, just started */}
      <rect x="66" y="112" width="18" height="10" rx="3" fill={LIME} {...stroke} strokeWidth={2.5} />
    </>
  );
}

function StaffScene() {
  return (
    <>
      <Ground />
      {/* owner waiting, empty spot beside for the first staff */}
      <circle cx="72" cy="52" r="17" fill="#F3C79B" {...stroke} />
      <path d="M55 50a17 17 0 0 1 34 0l-4-12a15 15 0 0 0-26 0z" fill={INK} />
      <circle cx="66" cy="54" r="2" fill={INK} />
      <circle cx="78" cy="54" r="2" fill={INK} />
      <path d="M66 62q6 5 12 0" fill="none" {...stroke} strokeWidth={2.5} />
      <path d="M48 122v-22a24 24 0 0 1 48 0v22z" fill={EMERALD} {...stroke} />
      <path d="M64 84h16l-8 14z" fill={CREAM} {...stroke} strokeWidth={2.5} />
      {/* dashed outline of the teammate to come */}
      <circle cx="128" cy="52" r="17" fill="none" stroke={INK} strokeWidth={2.5} strokeDasharray="5 6" opacity="0.6" />
      <path
        d="M104 122v-22a24 24 0 0 1 48 0v22z"
        fill="none"
        stroke={INK}
        strokeWidth={2.5}
        strokeDasharray="5 6"
        opacity="0.6"
      />
      <path d="M128 44v16M120 52h16" {...stroke} strokeWidth={2.5} opacity="0.6" />
    </>
  );
}

function MailScene() {
  return (
    <>
      <Ground />
      {/* invite envelope, stamp on, ready to fly */}
      <g transform="rotate(-4 100 82)">
        <rect x="46" y="46" width="108" height="72" rx="9" fill={CREAM} {...stroke} />
        <path d="M46 54l54 40 54-40" fill="none" {...stroke} />
        <rect x="126" y="56" width="20" height="24" rx="3" fill={LAVENDER} {...stroke} strokeWidth={2.5} />
        <path d="M131 72l5-9 5 9z" fill={CREAM} {...stroke} strokeWidth={2} />
        <circle cx="62" cy="100" r="9" fill={YELLOW} {...stroke} strokeWidth={2.5} />
        <path d="M58 100l3 3 5-6" fill="none" {...stroke} strokeWidth={2.5} />
      </g>
      <path d="M34 40q8-8 16-2M28 56q7-6 13-2" fill="none" {...stroke} strokeWidth={2.5} opacity="0.5" />
    </>
  );
}

function StoreScene() {
  return (
    <>
      <Ground />
      {/* shuttered shopfront waiting for its first owner */}
      <path d="M44 52l8-22h96l8 22" fill={CORAL} {...stroke} />
      {[60, 84, 108, 132].map((x) => (
        <path key={x} d={`M${x} 30l4 22`} {...stroke} strokeWidth={2.5} opacity="0.6" />
      ))}
      <rect x="52" y="52" width="96" height="70" fill={CREAM} {...stroke} />
      {[66, 80, 94, 108].map((y) => (
        <path key={y} d={`M60 ${y}h80`} stroke={INK} strokeWidth={2.5} opacity="0.3" />
      ))}
      <rect x="88" y="84" width="24" height="38" fill={SKY} {...stroke} strokeWidth={2.5} />
      <circle cx="106" cy="104" r="2.5" fill={INK} />
      {/* hanging sign, blank */}
      <path d="M132 52v10" {...stroke} strokeWidth={2.5} />
      <g transform="rotate(5 132 74)">
        <rect x="116" y="62" width="32" height="22" rx="4" fill={YELLOW} {...stroke} strokeWidth={2.5} />
        <path d="M123 73h18" {...stroke} strokeWidth={2.5} strokeDasharray="4 4" />
      </g>
    </>
  );
}

function CardScene() {
  return (
    <>
      <Ground />
      {/* payment card, never swiped yet */}
      <g transform="rotate(-5 100 80)">
        <rect x="40" y="46" width="120" height="74" rx="13" fill={LAVENDER} {...stroke} />
        <path d="M40 66h120" {...stroke} strokeWidth={2.5} opacity="0.55" />
        <rect x="56" y="78" width="24" height="18" rx="4" fill={YELLOW} {...stroke} strokeWidth={2.5} />
        <path d="M56 87h24M68 78v18" {...stroke} strokeWidth={2} opacity="0.6" />
        <path d="M56 108h44" {...stroke} strokeWidth={2.5} strokeDasharray="5 5" opacity="0.7" />
        <circle cx="132" cy="104" r="11" fill={CORAL} {...stroke} strokeWidth={2.5} />
        <circle cx="144" cy="104" r="11" fill={YELLOW} fillOpacity="0.75" {...stroke} strokeWidth={2.5} />
      </g>
    </>
  );
}

function TrophyScene() {
  return (
    <>
      <Ground />
      {/* trophy on its shelf, podium empty below */}
      <path d="M70 34h60v14a30 26 0 0 1-60 0z" fill={YELLOW} {...stroke} />
      <path d="M70 40H54a16 16 0 0 0 18 18M130 40h16a16 16 0 0 1-18 18" fill="none" {...stroke} />
      <path d="M94 72h12v14H94z" fill={YELLOW} {...stroke} strokeWidth={2.5} />
      <rect x="80" y="86" width="40" height="10" rx="3" fill={EMERALD} {...stroke} strokeWidth={2.5} />
      <path
        d="M100 44l3.5 7 7.5 1-5.5 5 1.5 7.5L100 61l-7 3.5L94.5 57 89 52l7.5-1z"
        fill={CREAM}
        {...stroke}
        strokeWidth={2}
      />
      {/* empty podium steps */}
      <path d="M52 122v-14h28v14M80 122v-24h40v24M120 122v-10h28v10" fill={CREAM} {...stroke} strokeWidth={2.5} />
    </>
  );
}

function BasketScene() {
  return (
    <>
      <Ground />
      {/* shopping basket, nothing picked yet */}
      <path d="M74 62L100 34l26 28" fill="none" {...stroke} />
      <circle cx="100" cy="34" r="5" fill={YELLOW} {...stroke} strokeWidth={2.5} />
      <path d="M46 62h108l-12 56a8 8 0 0 1-8 6H66a8 8 0 0 1-8-6z" fill={CORAL} {...stroke} />
      <path d="M42 62h116" {...stroke} strokeWidth={4} />
      {[72, 92, 112, 130].map((x) => (
        <path key={x} d={`M${x} 74l4 38`} {...stroke} strokeWidth={2.5} opacity="0.55" />
      ))}
      <path d="M54 92h92" {...stroke} strokeWidth={2.5} opacity="0.55" />
    </>
  );
}

function SearchScene() {
  return (
    <>
      <Ground />
      {/* magnifier over blank khata lines — nothing matched */}
      <g transform="rotate(-3 88 80)">
        <rect x="44" y="30" width="88" height="96" rx="7" fill={CREAM} {...stroke} />
        <path d="M70 30v96" stroke="#E4572E" strokeWidth={2} />
        {[52, 70, 88, 106].map((y) => (
          <path key={y} d={`M78 ${y}h40`} stroke={INK} strokeWidth={2.5} opacity="0.28" strokeLinecap="round" strokeDasharray="4 6" />
        ))}
      </g>
      <circle cx="118" cy="84" r="27" fill={SKY} fillOpacity="0.55" {...stroke} strokeWidth={4} />
      <path d="M138 104l20 20" {...stroke} strokeWidth={7} />
      <path d="M110 76l16 16M126 76l-16 16" {...stroke} strokeWidth={3.5} />
      <path d="M104 66a20 20 0 0 1 10-8" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" opacity="0.9" />
    </>
  );
}

function HappyScene() {
  return (
    <>
      <Ground />
      {/* full shelf, everything in order */}
      <path d="M48 30v92M152 30v92" {...stroke} />
      <path d="M40 58h120M40 92h120M40 122h120" {...stroke} />
      <path d="M40 58l8-14h104l8 14" fill={LIME} {...stroke} />
      <rect x="56" y="70" width="24" height="22" rx="3" fill={YELLOW} {...stroke} strokeWidth={2.5} />
      <rect x="86" y="66" width="20" height="26" rx="3" fill={LAVENDER} {...stroke} strokeWidth={2.5} />
      <rect x="112" y="72" width="28" height="20" rx="3" fill={CORAL} {...stroke} strokeWidth={2.5} />
      <rect x="58" y="100" width="28" height="22" rx="3" fill={SKY} {...stroke} strokeWidth={2.5} />
      <rect x="92" y="102" width="22" height="20" rx="3" fill={LIME} {...stroke} strokeWidth={2.5} />
      {/* big check badge */}
      <circle cx="138" cy="104" r="17" fill={EMERALD} {...stroke} />
      <path d="M129 104l6 6 12-13" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const scenes: Record<EmptyIllustration, () => React.ReactNode> = {
  shelf: ShelfScene,
  khata: KhataScene,
  receipt: ReceiptScene,
  wallet: WalletScene,
  chart: ChartScene,
  staff: StaffScene,
  mail: MailScene,
  store: StoreScene,
  card: CardScene,
  trophy: TrophyScene,
  basket: BasketScene,
  search: SearchScene,
  happy: HappyScene,
};

/**
 * Empty state in the landing page's own visual language: a warm cream
 * dashed card, a rotated sticker tag on its border, a hand-drawn scene
 * for the context, and a handwritten note whose arrow points at the CTA.
 * Use `framed` inside cards/widgets; leave it off inside table cells.
 * `compact` suits small widgets (watchlists, side panels).
 */
export function EmptyState({
  icon,
  illustration,
  title,
  description,
  action,
  tone = "emerald",
  tag,
  note,
  compact = false,
  framed = false,
  className,
}: {
  icon: LucideIcon;
  /** Drawn scene; inferred from `icon` when not given. */
  illustration?: EmptyIllustration;
  title: string;
  description?: string;
  action?: React.ReactNode;
  tone?: EmptyStateTone;
  /** Sticker text on the card border; sensible default per state. */
  tag?: string;
  /** Handwritten annotation pointing at the action. */
  note?: string;
  compact?: boolean;
  framed?: boolean;
  className?: string;
}) {
  const scene = illustration ?? illustrationForIcon(icon);
  const Scene = scenes[scene];
  const positive = scene === "happy";
  const sticker = tag ?? (positive ? "হিসাব পাক্কা!" : "এখনো খালি");
  const annotation =
    note ?? (positive ? "নিশ্চিন্ত থাকুন!" : action ? "এখান থেকে শুরু করুন!" : undefined);

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-xl flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-[#C9AE72] bg-[#FFF8E7] shadow-[0_14px_34px_-20px_rgba(122,90,20,0.55)] px-6 text-center",
        compact ? "py-7" : "py-10",
        framed && "max-w-none",
        className
      )}
    >
      {/* rotated sticker tag straddling the top border, like the hero tags */}
      <span
        aria-hidden
        className={cn(
          "absolute -top-3.5 left-6 -rotate-3 rounded-full border-2 border-[#26221C] px-3.5 py-1 text-xs font-bold whitespace-nowrap text-neutral-900 shadow-[2px_2px_0_#26221C]",
          positive ? "bg-[#A8E063]" : tagStyles[tone]
        )}
      >
        {sticker}
      </span>

      <svg
        viewBox="0 0 200 140"
        role="img"
        aria-hidden
        className={compact ? "h-[104px] w-[148px]" : "h-[140px] w-[200px]"}
      >
        <Scene />
      </svg>

      <h3
        className={cn(
          "mt-3 font-extrabold text-neutral-900 [font-family:var(--font-hind-siliguri),sans-serif]",
          compact ? "text-lg" : "text-xl"
        )}
      >
        {title}
      </h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-[15px] leading-[1.75] font-medium text-neutral-600">
          {description}
        </p>
      )}

      {action && (
        <div className="relative mt-6">
          {/* chunky landing-style CTA, whatever button the caller passed */}
          <div className="[&>a]:h-11 [&>a]:rounded-full [&>a]:border-2 [&>a]:border-[#26221C] [&>a]:bg-[#F6D34A] [&>a]:px-6 [&>a]:text-[15px] [&>a]:font-bold [&>a]:text-neutral-900 [&>a]:shadow-[3px_3px_0_#26221C] [&>a]:transition [&>a:hover]:-translate-y-0.5 [&>a:hover]:bg-[#f2c93c] [&>button]:h-11 [&>button]:rounded-full [&>button]:border-2 [&>button]:border-[#26221C] [&>button]:bg-[#F6D34A] [&>button]:px-6 [&>button]:text-[15px] [&>button]:font-bold [&>button]:text-neutral-900 [&>button]:shadow-[3px_3px_0_#26221C] [&>button]:transition [&>button:hover]:-translate-y-0.5 [&>button:hover]:bg-[#f2c93c]">
            {action}
          </div>

          {/* handwritten note + curved arrow pointing at the CTA */}
          {annotation && !compact && (
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-full ml-5 hidden w-[130px] -translate-y-[42%] select-none sm:block"
            >
              <p
                className={cn(
                  handwriting,
                  "-rotate-6 text-[15px] leading-snug font-semibold text-neutral-800"
                )}
              >
                {annotation}
              </p>
              <svg
                width="52"
                height="40"
                viewBox="0 0 44 34"
                fill="none"
                className="mt-0.5 -scale-x-100 text-neutral-800"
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
            </div>
          )}
        </div>
      )}

      {/* positive states get the note under the copy instead of a CTA arrow */}
      {positive && !action && annotation && !compact && (
        <p
          aria-hidden
          className={cn(
            handwriting,
            "mt-4 -rotate-3 text-[15px] font-semibold text-neutral-800"
          )}
        >
          {annotation}
        </p>
      )}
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
      illustration="search"
      tone="sky"
      compact={compact}
      tag="মিললো না!"
      note="এটা চাপলেই সব ফিরবে!"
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
