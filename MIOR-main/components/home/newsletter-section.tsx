/**
 * Art Collection — Newsletter Section
 * 124K+ Community & New Drops
 */

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { subscribeNewsletter } from "@/actions/newsletter.actions";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await subscribeNewsletter(email.trim());
      if (result.success) {
        toast.success(result.message || "Subscribed!", {
          description: "You'll receive updates on new Art Collection arrivals & offers.",
        });
        setEmail("");
      } else {
        toast.error(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-gradient-to-br from-[#831843] via-[#BE185D] to-[#6D28D9] py-16 md:py-20 text-white relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 text-center relative z-10">
        <p className="text-[11px] uppercase tracking-[0.3em] text-pink-200 font-bold mb-3">
          🌸 ART COLLECTION COMMUNITY 🌸
        </p>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight mb-3 font-serif">
          Join the 124K+ Art Collection Family
        </h2>
        <p className="text-sm text-pink-100 max-w-md mx-auto mb-8 font-sans">
          নতুন কালেকশন ড্রপ, স্পেশাল ডিসকাউন্ট এবং এলিফ্যান্ট রোড শোরুমের সব আপডেট সবার আগে সরাসরি পেতে যুক্ত হোন।
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="আপনার ইমেইল অ্যাড্রেস লিখুন"
            className="flex-1 h-12 px-5 bg-white/10 border border-white/20 text-white placeholder:text-pink-200/60 text-sm rounded-full focus:outline-none focus:border-pink-300 focus:bg-white/20 transition-colors backdrop-blur-md"
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-12 px-8 bg-white text-[#BE185D] text-sm font-bold tracking-wide hover:bg-pink-50 disabled:opacity-50 transition-colors rounded-full shadow-lg cursor-pointer shrink-0"
          >
            {isSubmitting ? "..." : "যুক্ত হোন"}
          </button>
        </form>

        <p className="text-[11px] text-pink-200/70 mt-4">নো স্প্যাম। যেকোনো সময় আনসাবস্ক্রাইব করতে পারবেন।</p>
      </div>
    </section>
  );
}

