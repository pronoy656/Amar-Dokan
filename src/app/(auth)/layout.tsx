import Image from "next/image";

/* Auth side panel: Pronoy's own login artwork
   (public/Your Business in One Place.png, transparent background)
   shown whole with object-contain — no cropping, no zoom — large and
   centered on a rich light-green gradient with a soft radial glow
   behind it, full height, with no text or frame. */

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[52fr_48fr]">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#EAF9EE] via-[#C9EFD2] to-[#9FDDB2] lg:block">
        {/* Soft radial glow behind the artwork */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(255,255,255,0.85),rgba(255,255,255,0)_70%)]"
        />
        <div
          aria-hidden
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-lime-200/40 blur-3xl"
        />
        <Image
          src="/Your%20Business%20in%20One%20Place.png"
          alt="দোকানদার ফোনে বিক্রি, খরচ, স্টক আর রিপোর্ট দেখছেন"
          fill
          priority
          sizes="52vw"
          className="object-contain object-center p-2 drop-shadow-[0_24px_40px_rgba(6,78,59,0.25)] xl:p-4"
        />
      </div>
      <div className="flex min-h-screen items-center justify-center bg-[#FAF6EE] px-4 py-8 sm:p-6 lg:min-h-0">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
