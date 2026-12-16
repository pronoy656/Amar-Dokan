import Image from "next/image";

/* Auth side panel: Pronoy's own login artwork
   (public/Your Business in One Place.png) filling the whole left
   panel edge to edge, full height, with no text or frame. */

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden lg:block">
        <Image
          src="/Your%20Business%20in%20One%20Place.png"
          alt="দোকানদার ফোনে বিক্রি, খরচ, স্টক আর রিপোর্ট দেখছেন"
          fill
          priority
          sizes="50vw"
          className="object-cover object-center"
        />
      </div>
      <div className="flex items-center justify-center bg-[#FAF6EE] px-4 py-8 sm:p-6">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
