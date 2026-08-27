"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      toast.success("বার্তা সফলভাবে পাঠানো হয়েছে!", {
        description: "আমাদের প্রতিনিধি দ্রুততম সময়ে আপনার সাথে যোগাযোগ করবেন।",
      });
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700 mb-1.5">
            আপনার নাম *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Full Name"
            className="w-full h-11 px-4 border border-pink-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:border-[#BE185D] transition-colors bg-[#FCF9FA]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700 mb-1.5">
            ফোন নম্বর *
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="017XX-XXXXXX"
            className="w-full h-11 px-4 border border-pink-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:border-[#BE185D] transition-colors bg-[#FCF9FA]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700 mb-1.5">
          ইমেইল (ঐচ্ছিক)
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="your@email.com"
          className="w-full h-11 px-4 border border-pink-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:border-[#BE185D] transition-colors bg-[#FCF9FA]"
        />
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700 mb-1.5">
          বিষয় *
        </label>
        <select
          required
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full h-11 px-4 border border-pink-200 rounded-xl text-xs text-gray-900 focus:outline-hidden focus:border-[#BE185D] transition-colors bg-[#FCF9FA]"
        >
          <option value="">বিষয় নির্বাচন করুন</option>
          <option value="order">নতুন অর্ডার ও ড্রেসের স্টক</option>
          <option value="ganga">Ganga Festive Suits কালেকশন</option>
          <option value="rangriti">Rangriti Modal Suits কালেকশন</option>
          <option value="delivery">ডেলিভারি ও ট্র্যাকিং সংক্রান্ত</option>
          <option value="other">অন্যান্য তথ্য</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-700 mb-1.5">
          আপনার বার্তা *
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="আপনার বার্তা বা পছন্দের ড্রেসের কোড লিখুন..."
          className="w-full p-4 border border-pink-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:outline-hidden focus:border-[#BE185D] transition-colors resize-none bg-[#FCF9FA]"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] hover:from-[#9D174D] hover:to-[#6D28D9] text-white text-xs font-bold uppercase tracking-[0.16em] rounded-full transition-all shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
      >
        <Send className="h-3.5 w-3.5 text-pink-200" />
        {isSubmitting ? "পাঠানো হচ্ছে..." : "মেসেজ পাঠান →"}
      </button>
    </form>
  );
}
