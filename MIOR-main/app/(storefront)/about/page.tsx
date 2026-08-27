import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";
import { Sparkles, Layers, Scissors, CheckCircle, MessageCircle, Heart, MapPin, Truck, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Art Collection | Women's Fashion Elephant Road Dhaka",
  description:
    "Learn about Art Collection (Elephant Road, Dhaka). Exclusive 3-piece suits, Ganga silk-cotton, Rangriti modal, and shibori tie-dye. 124K+ community on Facebook.",
  openGraph: {
    title: "About Us — Art Collection",
    description:
      "Style That Speaks Who You Are — Fashion That Makes You Shine. Exclusive women's clothing brand based in Elephant Road, Dhaka with nationwide Cash on Delivery.",
    images: ["/mior-assets/banner.jpg"],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FCF9FA]">
      {/* Hero Section */}
      <section className="relative h-[48vh] md:h-[58vh] overflow-hidden bg-black">
        <Image
          src="/mior-assets/banner.jpg"
          alt="Art Collection — Style That Speaks Who You Are"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#831843]/40 to-black/90" />
        <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-6">
          <span className="inline-block px-4 py-1.5 border border-pink-400/50 bg-white/10 text-pink-100 text-[11px] uppercase tracking-[0.24em] font-semibold rounded-full mb-4">
            🌸 আমাদের পরিচিতি • ABOUT ART COLLECTION
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-3 font-serif">
            ART COLLECTION
          </h1>
          <p className="text-pink-300 text-base md:text-lg font-bold tracking-[0.2em] uppercase font-sans">
            STYLE THAT SPEAKS WHO YOU ARE
          </p>
        </div>
      </section>

      {/* Tagline Banner */}
      <section className="bg-gradient-to-r from-[#BE185D] via-[#831843] to-[#6D28D9] py-5 px-6 text-center text-white">
        <p className="text-sm md:text-base font-semibold tracking-wide max-w-3xl mx-auto font-serif italic">
          🌸 &quot;মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস — FASHION THAT MAKES YOU SHINE&quot; 🌸
        </p>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Showcase */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border border-pink-200 bg-[#FFF5F8]">
              <Image
                src="/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg"
                alt="Art Collection Ganga Silk-Cotton Suit"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-pink-300/40 px-4 py-3 rounded-xl">
                <p className="text-pink-300 text-[10px] uppercase tracking-widest font-bold">
                  Boutique Showroom & Studio
                </p>
                <p className="text-white text-xs font-medium mt-0.5 font-serif">
                  Green Shoronica Goli 362, Floor 5, Elephant Road, Dhaka
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold mb-2">
                  আমাদের ব্র্যান্ড ও দর্শন
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4 font-serif">
                  Celebrating Modern Elegance,
                  <br />
                  <span className="italic font-normal text-[#BE185D]">Crafted for the Confident Woman</span>
                </h2>
              </div>

              <div className="border-l-4 border-[#E11D74] pl-5 py-2.5 bg-[#FFF5F8] rounded-r-xl">
                <p className="text-[#831843] italic text-sm leading-relaxed font-serif">
                  &ldquo;Art Collection-এর লক্ষ্য হলো দেশজুড়ে প্রতিটি নারীর কাছে সাশ্রয়ী মূল্যে প্রিমিয়াম কোয়ালিটির এক্সক্লুসিভ ডিজাইনার থ্রি-পিস ও বুটিক স্যুট পৌঁছে দেওয়া।&rdquo;
                </p>
                <p className="text-[11px] font-bold text-gray-900 uppercase tracking-wider mt-1.5">
                  — Art Collection Management Team | Elephant Road, Dhaka
                </p>
              </div>

              <div className="space-y-4 text-xs md:text-sm text-gray-700 leading-relaxed font-sans">
                <p>
                  ঢাকার ঐতিহ্যবাহী এলিফ্যান্ট রোডের গ্রিন স্মরণিকা গলিতে আমাদের প্রধান শোরুম ও কর্পোরেট অফিস অবস্থিত। আমাদের ফেসবুক পেজে রয়েছে <strong>১২৪,০০০+ (124K+)</strong> সক্রিয় ও সন্তুষ্ট গ্রাহকের বিশাল পরিবার।
                </p>
                <p>
                  আমাদের স্পেশাল কালেকশনের মধ্যে রয়েছে <strong>গঙ্গা (Ganga) প্রিমিয়াম সিল্ক-কটন</strong>, <strong>রংরীতি (Rangriti) ভিসকোস মোডাল</strong>, <strong>শিবোরি টাই-ডাই মিরর ওয়ার্ক</strong>, এবং <strong>হ্যান্ডব্লক ও কালামকারি সুতি ৩-পিস</strong>। সারা বাংলাদেশে হোম ডেলিভারিতে পার্সেল খুলে দেখে পেমেন্ট করার শতভাগ নিশ্চয়তা।
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-5 border-t border-b border-pink-200">
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-extrabold text-[#BE185D] font-serif">124K+</p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-600 font-bold mt-1">
                    FB Followers
                  </p>
                </div>
                <div className="text-center border-x border-pink-200">
                  <p className="text-2xl md:text-3xl font-extrabold text-[#7C3AED] font-serif">100%</p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-600 font-bold mt-1">
                    Authentic Suits
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl md:text-3xl font-extrabold text-[#BE185D] font-serif">64 Districts</p>
                  <p className="text-[10px] uppercase tracking-wide text-gray-600 font-bold mt-1">
                    COD Nationwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Art Collection */}
      <section className="py-16 bg-[#FFF5F8] px-6 border-t border-pink-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold mb-2">
              আমাদের মূল প্রতিশ্রুতি
            </p>
            <h2 className="text-3xl font-extrabold text-gray-900 font-serif">The Art Collection Promise</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 bg-white border border-pink-100 rounded-2xl shadow-xs space-y-3">
              <Layers className="h-6 w-6 text-[#BE185D]" />
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Pure Fabrics</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                প্রিমিয়াম সুতি, ভিসকোস মোডাল এবং লাক্সারি সিল্ক-কটন ফেব্রিক।
              </p>
            </div>
            <div className="p-6 bg-white border border-pink-100 rounded-2xl shadow-xs space-y-3">
              <Sparkles className="h-6 w-6 text-[#7C3AED]" />
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Intricate Work</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                গঙ্গা ও রংরীতির নিখুঁত হাতের কাজ, জরি এম্ব্রয়ডারি ও সোয়ারভস্কি স্টোন।
              </p>
            </div>
            <div className="p-6 bg-white border border-pink-100 rounded-2xl shadow-xs space-y-3">
              <ShieldCheck className="h-6 w-6 text-[#10B981]" />
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Doorstep Checking</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                ডেলিভারি ম্যানের সামনে পার্সেল দেখে নেওয়ার ১০০% গ্যারান্টি।
              </p>
            </div>
            <div className="p-6 bg-white border border-pink-100 rounded-2xl shadow-xs space-y-3">
              <Truck className="h-6 w-6 text-[#BE185D]" />
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Fast Delivery</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-sans">
                ঢাকায় ২৪-৪৮ ঘণ্টা (৳৮০), ঢাকার বাইরে ২-৪ দিনে ক্যাশ অন ডেলিভারি (৳১৫০)।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Community */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3 font-serif">যোগাযোগ & শোরুম</h2>
          <p className="text-gray-600 mb-10 max-w-xl mx-auto text-xs md:text-sm font-sans">
            যেকোনো জিজ্ঞাসা, বাল্ক অর্ডার কিংবা ড্রেসের বিস্তারিত জানতে আমাদের হটলাইনে কল করুন অথবা সরাসরি WhatsApp-এ মেসেজ দিন।
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFF5F8] rounded-2xl p-6 border border-pink-100">
              <MapPin className="h-6 w-6 text-[#BE185D] mx-auto mb-2" />
              <h3 className="font-bold text-[#BE185D] text-sm mb-2 uppercase tracking-wide">শোরুম ঠিকানা</h3>
              <p className="text-xs text-gray-700 leading-relaxed font-sans">
                {BUSINESS.ADDRESS}
              </p>
            </div>

            <div className="bg-[#FFF5F8] rounded-2xl p-6 border border-pink-100">
              <MessageCircle className="h-6 w-6 text-[#10B981] mx-auto mb-2" />
              <h3 className="font-bold text-[#BE185D] text-sm mb-2 uppercase tracking-wide">হটলাইন ও WhatsApp</h3>
              <a
                href={BUSINESS.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#BE185D] font-bold hover:underline inline-flex items-center gap-1.5 mt-1"
              >
                <span>{BUSINESS.PHONE}</span>
              </a>
              <p className="text-[10.5px] text-gray-500 mt-1">সকাল ১০:০০ – রাত ১০:০০ (Always Active)</p>
            </div>

            <div className="bg-[#FFF5F8] rounded-2xl p-6 border border-pink-100">
              <svg className="h-6 w-6 fill-[#1877F2] mx-auto mb-2" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <h3 className="font-bold text-[#BE185D] text-sm mb-2 uppercase tracking-wide">Facebook Page</h3>
              <a
                href={BUSINESS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#1877F2] font-bold hover:underline block"
              >
                Art Collection (124K+)
              </a>
              <p className="text-[10.5px] text-gray-500 mt-1">ইনবক্সে অর্ডার গ্রহণ করা হয়</p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center justify-center h-12 px-8 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white text-xs font-bold uppercase tracking-[0.16em] hover:opacity-90 transition-all rounded-full shadow-md"
            >
              সবগুলো ড্রেস দেখুন (All Products) →
            </Link>
            <a
              href={BUSINESS.WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-12 px-8 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1EBE5D] transition-all rounded-full shadow-md"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Direct Order</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

