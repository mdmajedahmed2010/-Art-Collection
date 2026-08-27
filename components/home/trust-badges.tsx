"use client";

/**
 * Art Collection — Trust Badges Section
 * Elephant Road Showroom | Cash on Delivery, Doorstep Checking & 48h Exchange
 */

import { useEffect, useRef, useState } from "react";
import { Truck, ShieldCheck, Sparkles, MapPin, Award, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

const badges = [
  {
    icon: Truck,
    title: "ক্যাশ অন ডেলিভারি",
    description: "সারা বাংলাদেশে হোম ডেলিভারি",
  },
  {
    icon: ShieldCheck,
    title: "দেখে নেওয়ার সুযোগ",
    description: "ডেলিভারি ম্যানের সামনে চেক করুন",
  },
  {
    icon: Sparkles,
    title: "১০০% প্রিমিয়াম ড্রেস",
    description: "গঙ্গা, রংরীতি ও শিফন কালেকশন",
  },
  {
    icon: Award,
    title: "দ্রুততম ডেলিভারি",
    description: "ঢাকায় ৳৮০ • ঢাকার বাইরে ৳১৫০",
  },
  {
    icon: MapPin,
    title: "শোরুম ও অফিস",
    description: "এলিফ্যান্ট রোড, ঢাকা-১২১৬",
  },
  {
    icon: MessageCircle,
    title: "হটলাইন ও হোয়াটসঅ্যাপ",
    description: `${BUSINESS.PHONE} (সকাল ১০টা - রাত ১০টা)`,
  },
];

export function TrustBadges() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white border-y border-pink-100 py-12 md:py-16 relative">
      {/* Pink-Purple gradient top divider */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E11D74]/50 to-transparent" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5 md:gap-5">
          {badges.map((badge, i) => (
            <div
              key={badge.title}
              className={`group flex flex-col items-center text-center gap-2.5 p-4 md:p-5 rounded-xl bg-[#FFF5F8] border border-pink-100 shadow-2xs transition-all duration-500 hover:shadow-md hover:border-[#E11D74]/40 hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-6 scale-[0.98]"
              }`}
              style={{
                transitionDelay: isVisible ? `${i * 70}ms` : "0ms",
              }}
            >
              <div className="flex items-center justify-center size-11 md:size-12 rounded-full bg-white text-[#BE185D] transition-all duration-500 group-hover:bg-gradient-to-r group-hover:from-[#BE185D] group-hover:to-[#7C3AED] group-hover:text-white shadow-xs border border-pink-200">
                <badge.icon className="h-5 w-5 stroke-[1.75]" />
              </div>

              <div className="space-y-1">
                <p className="text-[11px] md:text-[12px] font-bold uppercase tracking-wide text-[#BE185D] font-sans">
                  {badge.title}
                </p>
                <p className="text-[10px] md:text-[11px] text-gray-600 leading-relaxed font-sans font-medium">
                  {badge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
