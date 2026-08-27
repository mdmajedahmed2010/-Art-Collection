"use client";

/**
 * Art Collection — Brand Story Component
 * Elephant Road, Dhaka | Premium Women's Fashion & Boutique 3-Piece Sets
 */

import Link from "next/link";
import Image from "next/image";

export function BrandStory() {
  return (
    <section className="bg-[#FFF5F8] border-t border-pink-100 py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Photo */}
          <div className="lg:col-span-6 relative aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-lg group border border-pink-200">
            <Image
              src="/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg"
              alt="Art Collection — Style That Speaks Who You Are"
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Heritage badge */}
            <div className="absolute bottom-5 left-5 bg-black/75 backdrop-blur-md border border-pink-400/40 px-4 py-2.5 rounded-xl">
              <p className="text-pink-300 text-[10px] uppercase tracking-[0.2em] font-bold">ART COLLECTION</p>
              <p className="text-white text-xs font-serif mt-0.5">Elephant Road • Dhaka-1216, BD</p>
            </div>
          </div>

          {/* Right Side: Brand Narrative */}
          <div className="lg:col-span-6 space-y-6 lg:pl-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#BE185D] font-bold">
              আমাদের ব্র্যান্ড গল্প • OUR BRAND STORY
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight text-gray-900 font-serif">
              Style That Speaks Who You Are,
              <br />
              <span className="italic font-normal text-[#BE185D]">Fashion That Makes You Shine</span>
            </h2>

            <div className="border-l-3 border-[#E11D74] pl-4 py-1 text-[#831843] italic text-sm font-serif bg-pink-100/50 rounded-r-lg">
              &ldquo;মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸 প্রিমিয়াম ৩-পিস ও নান্দনিক উৎসবের পোশাক।&rdquo;
            </div>

            <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed font-sans">
              <p>
                ঢাকার প্রাণকেন্দ্র এলিফ্যান্ট রোডের গ্রিন স্মরণিকা গলিতে অবস্থিত <strong>Art Collection</strong> দেশের ফ্যাশনসচেতন নারীদের জন্য নিয়ে এসেছে এক্সক্লুসিভ ডিজাইনার ৩-পিস, গঙ্গা প্রিমিয়াম সিল্ক-কটন এবং রংরীতি ভিসকোস মোডাল কালেকশন।
              </p>
              <p>
                আমাদের প্রতিটি পোশাকে রয়েছে নিখুঁত এম্ব্রয়ডারি, জরি ও সিকুইন ওয়ার্ক এবং আকর্ষণীয় লেহেরিয়া ও ডিজিটাল প্রিন্ট ওড়না। সারা দেশে হোম ডেলিভারি ও পার্সেল দেখে পেমেন্ট করার সম্পূর্ণ নিশ্চয়তা।
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-pink-200">
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-extrabold text-[#BE185D] font-serif">124K+</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-600 font-bold">FB Community</p>
              </div>
              <div className="text-center border-x border-pink-200">
                <p className="text-2xl md:text-3xl font-extrabold text-[#7C3AED] font-serif">100%</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-600 font-bold">Premium Quality</p>
              </div>
              <div className="text-center">
                <p className="text-2xl md:text-3xl font-extrabold text-[#BE185D] font-serif">64 Districts</p>
                <p className="text-[10px] uppercase tracking-wider text-gray-600 font-bold">COD Available</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center justify-center h-12 px-8 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] hover:from-[#9D174D] hover:to-[#6D28D9] text-white text-xs font-bold uppercase tracking-[0.16em] transition-all rounded-full shadow-md hover:shadow-pink-500/25 active:scale-[0.98]"
              >
                আমাদের সম্পর্কে বিস্তারিত জানুন →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
