/**
 * Art Collection — Refund & Exchange Policy
 * Elephant Road, Dhaka | Women's Fashion & Boutique Suits
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Truck, Eye, Phone, AlertTriangle, CheckCircle2, MessageCircle, RefreshCw } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refund & Exchange Policy — Art Collection | Doorstep Checking Guarantee",
  description:
    "Art Collection-এর Refund ও 48-Hour Exchange Policy। ডেলিভারির সময় পণ্য দেখে নেওয়ার সুযোগ এবং ক্যাশ অন ডেলিভারি (COD)।",
};

const policyPoints = [
  {
    icon: Eye,
    title: "ডেলিভারির সময় দেখে নেওয়ার সুবিধা (Doorstep Checking)",
    body: "Art Collection-এর প্রতিটি ড্রেস ডেলিভারির সময় ডেলিভারি এজেন্টের সামনে প্যাকেট খুলে চেক করে বুঝে নেওয়ার ১০০% সুযোগ রয়েছে। কোনো অমিল থাকলে সাথে সাথে রিটার্ন করতে পারবেন।",
    type: "success",
  },
  {
    icon: RefreshCw,
    title: "৪৮ ঘণ্টার সহজ এক্সচেঞ্জ সুবিধা",
    body: "ডেলিভারি পাওয়ার পর কোনো ডিফেক্ট বা সাইজ সমস্যা পরিলক্ষিত হলে ৪৮ ঘণ্টার মধ্যে আমাদের WhatsApp (01779-650265) বা ফেসবুক ইনবক্সে জানান। ড্রেসটি অবিকৃত ও আনওয়াশড অবস্থায় থাকতে হবে।",
    type: "info",
  },
  {
    icon: Truck,
    title: "ডেলিভারি চার্জ ও সময়",
    body: "ঢাকার ভিতরে: ৳৮০ (২৪–৪৮ ঘণ্টার মধ্যে) | ঢাকার বাইরে: ৳১৫০ (২–৪ দিনের মধ্যে)। সারা বাংলাদেশে সম্পূর্ণ ক্যাশ অন ডেলিভারি (COD) সুবিধা।",
    type: "info",
  },
  {
    icon: AlertTriangle,
    title: "ব্যবহারের পর এক্সচেঞ্জ প্রযোজ্য নয়",
    body: "পণ্য পরিধান, ধোয়া (wash) বা অল্টার করার পর এক্সচেঞ্জ বা রিফান্ড প্রযোজ্য হবে না।",
    type: "warning",
  },
  {
    icon: ShieldCheck,
    title: "100% কোয়ালিটি ও কালার গ্যারান্টি",
    body: "গঙ্গা প্রিমিয়াম সিল্ক-কটন, রংরীতি মোডাল ও সুতি ৩-পিসের অরিজিনাল কোয়ালিটি ও রঙের নিশ্চয়তা।",
    type: "success",
  },
];

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FCF9FA]">
      {/* Page Header */}
      <section className="bg-black py-16 md:py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-gradient-to-r from-[#BE185D] to-[#7C3AED]" />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1.5 border border-pink-400/40 bg-white/10 text-pink-100 text-[11px] uppercase tracking-[0.24em] font-semibold rounded-full">
            🌸 কাস্টমার সুরক্ষা ও নীতিমালা
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-serif">
            Refund & Exchange Policy
          </h1>
          <p className="text-pink-100 text-xs md:text-sm leading-relaxed font-sans">
            Art Collection-এ অর্ডার করার আগে আমাদের পণ্য যাচাই, ৪৮ ঘণ্টার এক্সচেঞ্জ ও ডেলিভারি নীতিমালা জেনে নিন।
          </p>
        </div>
      </section>

      {/* Main Alert */}
      <section className="bg-gradient-to-r from-[#BE185D] via-[#831843] to-[#6D28D9] py-4 px-6 text-white">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-2.5 justify-center flex-wrap text-center">
            <CheckCircle2 className="h-4 w-4 text-pink-300 shrink-0" />
            <p className="text-xs md:text-sm font-bold tracking-wide font-sans">
              🌸 ডেলিভারির সময় দেখে নেওয়ার সুযোগ | সারা দেশে ক্যাশ অন ডেলিভারি (COD) 🌸
            </p>
            <CheckCircle2 className="h-4 w-4 text-pink-300 shrink-0" />
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Policy Cards */}
          <div className="space-y-4 mb-14">
            {policyPoints.map((point, idx) => (
              <div
                key={point.title}
                className={`flex items-start gap-4 p-5 rounded-2xl border ${
                  point.type === "warning"
                    ? "bg-amber-50/80 border-amber-200 border-l-4 border-l-amber-500"
                    : point.type === "success"
                    ? "bg-emerald-50/80 border-emerald-100 border-l-4 border-l-emerald-600"
                    : "bg-white border-pink-100 border-l-4 border-l-[#BE185D]"
                }`}
              >
                <div
                  className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    point.type === "warning"
                      ? "bg-amber-100 text-amber-700"
                      : point.type === "success"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-pink-50 text-[#BE185D]"
                  }`}
                >
                  <point.icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-gray-400 font-mono">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className={`text-xs md:text-sm font-bold uppercase tracking-wide ${
                        point.type === "warning"
                          ? "text-amber-800"
                          : point.type === "success"
                          ? "text-emerald-800"
                          : "text-gray-900"
                      }`}
                    >
                      {point.title}
                    </h2>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">{point.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-[#FFF5F8] rounded-2xl p-6 md:p-8 border border-pink-100 mb-10">
            <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-5 flex items-center gap-2 font-serif">
              <span className="text-[#BE185D]">🌸</span>
              সাধারণ প্রশ্নোত্তর (FAQ)
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "ডেলিভারির সময় ড্রেস দেখে নেওয়া যাবে?",
                  a: "হ্যাঁ! ডেলিভারি ম্যানের সামনে পার্সেল খুলে ড্রেসের কোয়ালিটি ও কালার সম্পূর্ণভাবে দেখে বুঝে নিতে পারবেন।",
                },
                {
                  q: "ড্রেস এক্সচেঞ্জ করতে চাইলে করণীয় কী?",
                  a: "ডেলিভারি পাওয়ার ৪৮ ঘণ্টার মধ্যে আমাদের WhatsApp (01779-650265) অথবা ফেসবুক ইনবক্সে ড্রেসের ছবিসহ জানান। আমরা দ্রুত সমাধান করব।",
                },
                {
                  q: "ডেলিভারি চার্জ কত?",
                  a: "ঢাকার ভিতরে ৳৮০ এবং ঢাকার বাইরে ৳১৫০। পুরো টাকাই ক্যাশ অন ডেলিভারিতে পরিশোধ করতে পারবেন।",
                },
                {
                  q: "ডেলিভারি হতে কতদিন সময় লাগে?",
                  a: "ঢাকার ভিতরে ২৪–৪৮ ঘণ্টা এবং ঢাকার বাইরে ২–৪ কার্যদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।",
                },
              ].map((faq) => (
                <div key={faq.q} className="border-b border-pink-200 pb-4 last:border-0 last:pb-0">
                  <p className="text-xs md:text-sm font-bold text-gray-900 mb-1 font-serif">প্রশ্ন: {faq.q}</p>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans">উত্তর: {faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact for Help */}
          <div className="text-center space-y-4">
            <p className="text-xs text-gray-500 font-sans">
              নীতিমালা সম্পর্কে বিস্তারিত জানতে বা সহায়তা পেতে:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={BUSINESS.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-7 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp সাপোর্ট ({BUSINESS.PHONE})
              </a>
              <a
                href={`tel:${BUSINESS.PHONE.replace(/[^0-9+]/g, "")}`}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 border border-pink-300 text-[#BE185D] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-pink-50 transition-all"
              >
                <Phone className="h-3.5 w-3.5" />
                {BUSINESS.PHONE}
              </a>
            </div>
            <div className="pt-2">
              <Link
                href="/contact"
                className="text-xs text-[#BE185D] hover:underline font-bold"
              >
                Contact Us পেজে যান →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

