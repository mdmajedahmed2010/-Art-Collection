"use client";

/**
 * Art Collection — Footer Component
 * Elephant Road, Dhaka, Bangladesh — Premium Women's Fashion & Boutique 3-Piece Sets
 * Official Page: https://www.facebook.com/profile.php?id=100071604917284
 */

import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/constants";
import { MessageCircle, Phone, Mail, MapPin, CheckCircle, Truck, Sparkles } from "lucide-react";

const shopLinks = [
  { href: "/collections/exclusive-three-piece-sets", label: "Exclusive 3-Piece Sets" },
  { href: "/collections/ganga-festive-silk-cotton", label: "Ganga Festive Silk-Cotton" },
  { href: "/collections/rangriti-modal-handwork", label: "Rangriti Modal Handwork" },
  { href: "/collections/shibori-tie-dye", label: "Shibori & Tie-Dye Collection" },
  { href: "/collections/handblock-floral-cotton", label: "Handblock & Floral Cotton" },
  { href: "/collections/festive-party-boutique", label: "Festive & Party Boutique" },
];

const helpLinks = [
  { href: "/track-order", label: "অর্ডার ট্র্যাক করুন (Track Order)" },
  { href: "/refund-policy", label: "রিটার্ন ও এক্সচেঞ্জ পলিসি (Return Policy)" },
  { href: "/contact", label: "যোগাযোগ ও সাপোর্ট (Contact Us)" },
  { href: "/about", label: "আমাদের সম্পর্কে (About Us)" },
  { href: "/terms", label: "শর্তাবলী (Terms & Conditions)" },
  { href: "/privacy-policy", label: "প্রাইভেসি পলিসি (Privacy Policy)" },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function Footer({ settings = {} }: { settings?: Record<string, any> }) {
  return (
    <footer className="bg-[#FFF5F8] border-t border-pink-100">
      {/* Brand Newsletter Section — Deep Rose & Violet Gradient */}
      <div className="bg-gradient-to-r from-[#BE185D] via-[#831843] to-[#6D28D9] text-white py-14 md:py-18 relative overflow-hidden">
        {/* Soft radial glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-pink-400/20 blur-3xl pointer-events-none rounded-full" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2.5 text-center md:text-left max-w-lg">
              <span className="inline-block px-3 py-1 rounded-full border border-pink-300/40 bg-white/10 text-pink-100 text-[10px] uppercase tracking-[0.2em] font-semibold">
                🌸 আর্ট কালেকশন স্পেশাল অফার
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-serif">
                Join Art Collection VIP Club
              </h3>
              <p className="text-xs md:text-sm text-pink-100/90 leading-relaxed font-sans">
                নতুন ডিজাইনার থ্রি-পিস, গঙ্গা ও রংরীতি কালেকশনের আকর্ষণীয় অফার এবং ছাড়ের আপডেট সবার আগে পেতে যুক্ত হোন।
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("ধন্যবাদ! Art Collection পরিবারে আপনাকে স্বাগতম!");
              }}
              className="w-full md:w-auto flex flex-col sm:flex-row gap-2.5 items-stretch max-w-md shrink-0"
            >
              <input
                type="email"
                required
                placeholder="আপনার ইমেইল ঠিকানা লিখুন"
                className="h-11 px-4 bg-black/30 border border-white/30 text-white text-xs placeholder:text-pink-200 rounded-lg focus:outline-hidden focus:border-pink-300 w-full sm:w-72 transition-colors"
              />
              <button
                type="submit"
                className="h-11 px-6 bg-white hover:bg-pink-50 text-[#BE185D] text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-md active:scale-[0.98] cursor-pointer shrink-0"
              >
                সাবস্ক্রাইব
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src={typeof settings.store_logo === "string" && settings.store_logo ? settings.store_logo : "/mior-assets/logo.jpg"}
                alt="Art Collection"
                width={50}
                height={50}
                className="h-12 w-12 object-cover rounded-full ring-2 ring-[#E11D74]/50 shadow-sm"
              />
              <div>
                <p className="text-[16px] font-extrabold text-[#BE185D] uppercase tracking-[0.14em] font-serif">
                  ART COLLECTION
                </p>
                <p className="text-[8.5px] text-[#7C3AED] font-bold tracking-[0.22em] uppercase">
                  WOMEN'S FASHION
                </p>
              </div>
            </Link>
            <p className="text-xs md:text-sm text-gray-700 leading-relaxed max-w-sm font-sans">
              মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸 প্রিমিয়াম ডিজাইনার ৩-পিস, গঙ্গা ও রংরীতি কালেকশনে সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={settings.social_facebook || BUSINESS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1877F2] hover:opacity-80 transition-opacity flex items-center gap-1.5 text-xs font-bold bg-white px-3 py-1.5 rounded-full border border-pink-200 shadow-2xs"
                aria-label="Art Collection Facebook Page"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                <span>Facebook (124K+)</span>
              </a>

              <a
                href={BUSINESS.INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E1306C] hover:opacity-80 transition-opacity flex items-center gap-1.5 text-xs font-bold bg-white px-3 py-1.5 rounded-full border border-pink-200 shadow-2xs"
                aria-label="Art Collection Instagram"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                <span>@artcollection.official</span>
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE185D] mb-4">
              কালেকশনসমূহ
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-gray-700 hover:text-[#BE185D] transition-colors font-medium block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE185D] mb-4">
              গ্রাহক সেবা & পলিসি
            </h4>
            <ul className="space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs md:text-sm text-gray-700 hover:text-[#BE185D] transition-colors font-medium block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#BE185D] mb-4">
              যোগাযোগ & অর্ডার
            </h4>
            <ul className="space-y-2.5 text-xs md:text-sm text-gray-700 font-medium">
              <li>
                <span className="text-[11px] text-gray-500 block">হটলাইন ও মোবাইল:</span>
                <a
                  href={`tel:${BUSINESS.PHONE}`}
                  className="text-[#BE185D] font-bold hover:underline inline-flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="h-3.5 w-3.5 text-[#BE185D]" />
                  <span>{BUSINESS.PHONE}</span>
                </a>
              </li>
              <li>
                <span className="text-[11px] text-gray-500 block">WhatsApp অর্ডার (Always Active):</span>
                <a
                  href={BUSINESS.WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#10B981] font-bold hover:underline inline-flex items-center gap-1.5 mt-0.5"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>{BUSINESS.WHATSAPP}</span>
                </a>
              </li>
              <li>
                <span className="text-[11px] text-gray-500 block">ইমেইল:</span>
                <a
                  href={`mailto:${settings.store_email || BUSINESS.EMAIL}`}
                  className="hover:text-[#BE185D] transition-colors"
                >
                  {settings.store_email || BUSINESS.EMAIL}
                </a>
              </li>
              <li className="leading-relaxed pt-1 text-[12px] text-gray-600">
                <span className="inline-flex items-center gap-1 font-semibold text-gray-700 block mb-0.5">
                  <MapPin className="h-3 w-3 text-[#BE185D]" /> ঠিকানা:
                </span>
                {settings.store_address || BUSINESS.ADDRESS}
              </li>
              <li className="pt-2">
                <a
                  href={BUSINESS.WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white text-[11px] font-bold rounded-lg uppercase tracking-wider hover:opacity-90 transition-all shadow-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-white" />
                  <span>WhatsApp Direct Order</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-pink-100 bg-[#FDF2F8]">
        <div className="container mx-auto px-6 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600 font-medium">
          <p>© {new Date().getFullYear()} Art Collection (Women's Fashion). All rights reserved.</p>
          <p className="flex items-center gap-2 flex-wrap justify-center text-[11px]">
            <span className="text-emerald-700 font-semibold">✓ Cash on Delivery Nationwide</span>
            <span>•</span>
            <span>ঢাকা: ৳৮০</span>
            <span>•</span>
            <span>ঢাকার বাইরে: ৳১৫০</span>
            <span>•</span>
            <span className="text-[#BE185D] font-bold">দেখে নেওয়ার সুবিধা</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

