/**
 * Art Collection — Privacy Policy
 * Elephant Road, Dhaka | Women's Fashion & Boutique Suits
 */

import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy — Art Collection | Women's Fashion Elephant Road",
  description:
    "Art Collection-এর Privacy Policy। আমরা আপনার ব্যক্তিগত তথ্যের নিরাপত্তাকে সর্বোচ্চ গুরুত্ব দিই।",
};

const privacySections = [
  {
    id: "01",
    title: "আমরা কোন তথ্য সংগ্রহ করি?",
    content: `আপনি যখন আমাদের ওয়েবসাইট বা WhatsApp-এ অর্ডার করেন, তখন আমরা নিচের তথ্য সংগ্রহ করি:
• আপনার পূর্ণ নাম
• ফোন / WhatsApp নম্বর
• ডেলিভারি ঠিকানা ও জেলা
• ইমেইল (যদি প্রদান করেন)`,
  },
  {
    id: "02",
    title: "আমরা এই তথ্য কীভাবে ব্যবহার করি?",
    content: `আপনার তথ্য শুধুমাত্র নিম্নলিখিত উদ্দেশ্যে ব্যবহৃত হয়:
• অর্ডারকৃত ড্রেস সঠিকভাবে প্যাকেজিং ও ডিসপ্যাচ নিশ্চিতকরণ
• অনুমোদিত কুরিয়ার সার্ভিসের মাধ্যমে আপনার ঠিকানায় পার্সেল পৌঁছে দেওয়া
• অর্ডার কনফার্মেশন ও ট্র্যাকিং আপডেট প্রদান
• কাস্টমার কেয়ার ও এক্সচেঞ্জ সহায়তা`,
  },
  {
    id: "03",
    title: "তৃতীয় পক্ষের সাথে তথ্য শেয়ারিং",
    content: `আমরা আপনার ব্যক্তিগত তথ্য কোনো বাণিজ্যিক উদ্দেশ্যে বিক্রি বা অপব্যবহার করি না।
শুধুমাত্র পার্সেল ডেলিভারির সুবিধার্থে কুরিয়ার সার্ভিস আপনার নাম, ঠিকানা ও ফোন নম্বর পায়।`,
  },
  {
    id: "04",
    title: "WhatsApp ও সামাজিক মাধ্যম সুরক্ষা",
    content: `WhatsApp ও Facebook Messenger-এ আদান-প্রদানকৃত বার্তা সম্পূর্ণ সুরক্ষিত ও কনফিডেন্সিয়াল রাখা হয়।`,
  },
  {
    id: "05",
    title: "তথ্যের নিরাপত্তা",
    content: `আমাদের ওয়েবসাইটে আধুনিক SSL এনক্রিপশন ব্যবহৃত হয়। গ্রাহকের অর্ডার হিস্ট্রি কঠোরভাবে সুরক্ষিত।`,
  },
  {
    id: "06",
    title: "যোগাযোগ ও তথ্য সংশোধন",
    content: `আপনার ঠিকানার কোনো পরিবর্তন বা তথ্য সংশোধনের প্রয়োজন হলে আমাদের হটলাইন ${BUSINESS.PHONE} অথবা WhatsApp-এ মেসেজ দিন।`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FCF9FA]">
      {/* Page Header */}
      <section className="bg-black py-16 md:py-20 px-6 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1.5 border border-pink-400/40 bg-white/10 text-pink-100 text-[11px] uppercase tracking-[0.24em] font-semibold rounded-full">
            🌸 গোপনীয়তা নীতি
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-serif">
            Privacy Policy
          </h1>
          <p className="text-pink-100 text-xs md:text-sm leading-relaxed font-sans">
            Art Collection গ্রাহকের ব্যক্তিগত তথ্য ও অর্ডারের নিরাপত্তাকে সর্বোচ্চ অগ্রাধিকার দেয়।
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {privacySections.map((sec) => (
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

          <div className="text-center pt-8">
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

