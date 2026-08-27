"use client";

/**
 * Art Collection — Brand Story & Quality Pillars Section (Homepage)
 * Elephant Road, Dhaka | Premium Women's Fashion & Boutique 3-Piece Sets
 */

import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, Scissors, Layers, Palette, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { motion } from "framer-motion";

export function EditorialSection() {
  return (
    <section className="py-16 md:py-24 bg-[#FFF5F8] relative border-y border-pink-100 overflow-hidden">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px 0px" }}
        className="container mx-auto px-4 md:px-12 lg:px-16 max-w-7xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="lg:col-span-5 relative group"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-[#BE185D]/10 to-[#7C3AED]/10 border border-pink-300/40 rounded-2xl -z-10 translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-lg border border-pink-100">
              <Image
                src="/mior-assets/788017445_1093768393019981_721869894452146401_n.jpg"
                alt="Art Collection — Premium Women's Fashion"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
              },
            }}
            className="lg:col-span-7 space-y-5 lg:pl-4"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#BE185D]" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold">
                  THE ART COLLECTION PROMISE
                </p>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-[1.15] text-gray-900 font-serif">
                Style That Speaks Who You Are — <span className="italic font-normal text-[#BE185D]">Fashion That Makes You Shine</span>
              </h2>
            </div>

            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-sans">
              ঢাকার ঐতিহ্যবাহী এলিফ্যান্ট রোড থেকে পরিচালিত <strong>Art Collection</strong> দেশের নারীদের জন্য নিয়ে এসেছে আভিজাত্য ও আধুনিকতার অনন্য মেলবন্ধন। প্রতিটি পোশাকে সেরা মানের কটন, প্রিমিয়াম ভিসকোস মোডাল এবং গঙ্গা ব্র্যান্ডের অরিজিনাল এম্ব্রয়ডারি কালেকশন।
            </p>

            {/* 4-Step Craft Pillars */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-start gap-2.5 p-3.5 bg-white border border-pink-100 rounded-xl shadow-2xs">
                <Layers className="h-4 w-4 text-[#BE185D] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Pure Silk-Cotton & Modal</h4>
                  <p className="text-[11px] text-gray-500">প্রিমিয়াম সুতি ও আরামদায়ক ভিসকোস মোডাল ফেব্রিক</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 bg-white border border-pink-100 rounded-xl shadow-2xs">
                <Palette className="h-4 w-4 text-[#7C3AED] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Zari & Thread Work</h4>
                  <p className="text-[11px] text-gray-500">গঙ্গা ও রংপুরীর নিখুঁত হাতের কাজ ও জরি এম্ব্রয়ডারি</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 bg-white border border-pink-100 rounded-xl shadow-2xs">
                <Scissors className="h-4 w-4 text-[#BE185D] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Designer Dupatta</h4>
                  <p className="text-[11px] text-gray-500">আকর্ষণীয় লেহেরিয়া, অরগাঞ্জা ও শিফন ওড়না</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 bg-white border border-pink-100 rounded-xl shadow-2xs">
                <ShieldCheck className="h-4 w-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">Doorstep Checking COD</h4>
                  <p className="text-[11px] text-gray-500">পার্সেল দেখে নেওয়ার ১০০% নিশ্চয়তা ও ক্যাশ অন ডেলিভারি</p>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-5 bg-white border-l-4 border-[#BE185D] rounded-xl shadow-2xs">
              <p className="text-xs md:text-sm text-gray-800 leading-relaxed font-serif italic">
                &ldquo;মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸 প্রিমিয়াম কোয়ালিটি ও সঠিক দামের বিশ্বস্ত প্রতিষ্ঠান।&rdquo;
              </p>
              <p className="text-[11px] font-bold text-[#BE185D] uppercase tracking-wider mt-2">
                — Art Collection, Elephant Road, Dhaka
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center h-12 px-8 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] hover:from-[#9D174D] hover:to-[#6D28D9] text-white text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 rounded-full shadow-md hover:shadow-pink-500/25 active:scale-[0.98]"
              >
                সবগুলো ড্রেস দেখুন (All Outfits)
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BE185D] border-b-2 border-pink-300 hover:border-[#BE185D] pb-1 transition-all"
              >
                আমাদের শোরুম ও গল্প
                <ArrowRight className="h-3.5 w-3.5 text-[#BE185D]" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
