import Link from "next/link";
import { Store, Package, FileText, BarChart3 } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <Store className="h-6 w-6" />
          Amar Dokan
        </Link>
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            আপনার দোকানের হিসাব,
            <br />
            এখন এক জায়গায়।
          </h1>
          <ul className="space-y-4 text-primary-foreground/90">
            <li className="flex items-center gap-3">
              <Package className="h-5 w-5 shrink-0" />
              Product, stock আর low-stock alert
            </li>
            <li className="flex items-center gap-3">
              <FileText className="h-5 w-5 shrink-0" />
              Invoice, PDF আর বাকির হিসাব
            </li>
            <li className="flex items-center gap-3">
              <BarChart3 className="h-5 w-5 shrink-0" />
              Daily sales report আর chart
            </li>
          </ul>
        </div>
        <p className="text-sm text-primary-foreground/70">
          বাংলাদেশের ছোট দোকানদারদের জন্য তৈরি।
        </p>
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  );
}
