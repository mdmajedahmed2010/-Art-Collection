/**
 * Art Collection — 404 Not Found Page
 * Elephant Road, Dhaka | Women's Fashion & Boutique Suits
 */

import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-[#FCF9FA]">
      <div className="text-center space-y-7 max-w-lg">
        {/* Brand Logo */}
        <div className="flex justify-center">
          <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-pink-300 shadow-md">
            <Image
              src="/mior-assets/logo.jpg"
              alt="Art Collection"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* 404 Text */}
        <div className="space-y-2.5">
          <p className="text-8xl md:text-9xl font-extrabold text-pink-200 leading-none font-serif">404</p>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 font-serif">
            পেজটি পাওয়া যাচ্ছে না
          </h1>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-sm mx-auto font-sans">
            দুঃখিত, আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে বা আর নেই। আমাদের হোম পেজ বা নতুন কালেকশনে ফিরে যান।
          </p>
        </div>

        {/* Brand Tagline */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF5F8] border border-pink-200">
          <span className="text-[#BE185D] text-xs">🌸</span>
          <p className="text-[11px] text-[#BE185D] font-bold tracking-wider uppercase font-sans">
            ART COLLECTION — STYLE THAT SPEAKS WHO YOU ARE
          </p>
          <span className="text-[#BE185D] text-xs">🌸</span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-md"
          >
            হোম পেজে যান
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-pink-300 text-[#BE185D] text-xs font-bold uppercase tracking-wider hover:bg-pink-50 transition-all"
          >
            সব ড্রেস দেখুন (All Products)
          </Link>
        </div>
      </div>
    </div>
  );
}

