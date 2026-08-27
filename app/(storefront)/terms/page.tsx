/**
 * Art Collection — Terms & Conditions
 * Elephant Road, Dhaka | Women's Fashion & Boutique Suits
 */

import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions — Art Collection | Women's Fashion Elephant Road",
  description:
    "Art Collection-এর Terms & Conditions। অর্ডার প্রক্রিয়া, ডেলিভারি ও ডোরস্টেপ চেকিং শর্তাবলী।",
};

const sections = [
  {
    id: "01",
    title: "আমাদের ব্র্যান্ড পরিচিতি",
    content: `Art Collection বাংলাদেশের নারীদের আধুনিক ফ্যাশন ও এক্সক্লুসিভ ডিজাইনার পোশাকের একটি অন্যতম শীর্ষস্থানীয় ব্র্যান্ড। আমাদের শোরুম ও কর্পোরেট অফিস ঢাকার গ্রিন স্মরণিকা গলি ৩৬২, ফ্লোর ৫, এলিফ্যান্ট রোড, ঢাকা-১২১৬-এ অবস্থিত।`,
  },
  {
    id: "02",
    title: "প্রোডাক্টের সত্যতা ও মান নিশ্চয়তা",
    content: `আমাদের প্রতিটি থ্রি-পিস, গঙ্গা সিল্ক-কটন এবং রংরীতি মোডাল স্যুট শতভাগ জেনুইন ও প্রিমিয়াম কোয়ালিটির ফেব্রিক ও সূক্ষ্ম কারুকাজে প্রস্তুত।`,
  },
  {
    id: "03",
    title: "ডেলিভারি চার্জ ও পেমেন্ট পদ্ধতি",
    content: `• ঢাকা সিটির ভিতরে: ৳৮০ (২৪–৪৮ ঘণ্টার মধ্যে ডেলিভারি)
• ঢাকা সিটির বাইরে: ৳১৫০ (২–৪ দিনের মধ্যে ডেলিভারি)
• সারা বাংলাদেশে শতভাগ ক্যাশ অন ডেলিভারি (COD) সুবিধা। পণ্য হাতে পেয়ে চেক করে সম্পূর্ণ মূল্য পরিশোধ করুন।`,
  },
  {
    id: "04",
    title: "ডেলিভারির সময় ডোরস্টেপ চেকিং",
    content: `ডেলিভারি ম্যানের সামনে পার্সেল খুলে ড্রেসের কালার ও কোয়ালিটি দেখে নেওয়ার শতভাগ অধিকার আপনার রয়েছে।`,
  },
  {
    id: "05",
    title: "৪৮ ঘণ্টার এক্সচেঞ্জ পলিসি",
    content: `ডেলিভারি পাওয়ার ৪৮ ঘণ্টার মধ্যে কোনো ম্যানুফ্যাকচারিং ডিফেক্ট বা রঙের অমিল থাকলে আমাদের WhatsApp (${BUSINESS.PHONE}) নম্বরে যোগাযোগ করে এক্সচেঞ্জ সেবা গ্রহণ করা যাবে।`,
  },
  {
    id: "06",
    title: "যোগাযোগ ও কাস্টমার কেয়ার",
    content: `হটলাইন ও WhatsApp: ${BUSINESS.PHONE}
Facebook: ${BUSINESS.FACEBOOK}
Email: ${BUSINESS.EMAIL}
ঠিকানা: ${BUSINESS.ADDRESS}`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#FCF9FA]">
      {/* Page Header */}
      <section className="bg-black py-16 md:py-20 px-6 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1.5 border border-pink-400/40 bg-white/10 text-pink-100 text-[11px] uppercase tracking-[0.24em] font-semibold rounded-full">
            🌸 নিয়ম ও শর্তাবলী
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-serif">
            Terms & Conditions
          </h1>
          <p className="text-pink-100 text-xs md:text-sm leading-relaxed font-sans">
            Art Collection-এ কেনাকাটা করার আগে আমাদের শর্তাবলী ও সেবা নীতিমালা জেনে নিন।
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {sections.map((sec) => (
            <div
              key={sec.id}
              className="bg-white border border-pink-100 rounded-2xl p-6 md:p-8 shadow-xs"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-bold text-[#BE185D] bg-pink-50 px-2.5 py-1 rounded-full">
                  {sec.id}
                </span>
                <h2 className="text-base md:text-lg font-bold text-gray-900 font-serif">
                  {sec.title}
                </h2>
              </div>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-sans whitespace-pre-line">
                {sec.content}
              </p>
            </div>
          ))}

          <div className="text-center pt-6">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-8 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:opacity-90 transition-all shadow-md"
            >
              Contact Support →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

