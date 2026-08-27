/**
 * MIOR — Checkout Layout
 * Isolated layout for focused checkout flow
 */

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FDFAF6]">
      {/* Minimal Header */}
      <header className="bg-white border-b border-[#4A0E17]/10 shadow-xs">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/cart"
            className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#4A0E17] hover:text-[#3E1010] font-bold transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Cart
          </Link>

          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/mior-assets/logo.jpg"
              alt="MIOR"
              width={36}
              height={36}
              className="h-9 w-9 object-cover rounded-full ring-1 ring-[#B8924A]/40"
            />
            <div className="text-center">
              <span className="text-xl font-bold tracking-[0.16em] text-[#4A0E17] font-serif block leading-none">
                MIOR
              </span>
              <span className="text-[7.5px] font-medium tracking-[0.2em] text-[#B8924A] uppercase block mt-0.5">
                WHERE STYLE MEETS COMFORT
              </span>
            </div>
          </Link>

          <div className="w-24" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#4A0E17]/10 py-6 bg-white">
        <div className="container mx-auto px-4 text-center text-xs text-neutral-500 font-medium">
          <p>
            © {new Date().getFullYear()} MIOR. Secure guest checkout.{" "}
            <Link href="/terms" className="underline hover:text-[#4A0E17]">
              Terms
            </Link>{" "}
            ·{" "}
            <Link href="/refund-policy" className="underline hover:text-[#4A0E17]">
              Refund Policy
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
