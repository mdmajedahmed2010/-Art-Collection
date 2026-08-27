/**
 * Art Collection — Contact Us Page
 * Elephant Road, Dhaka | Women's Fashion & Boutique Suits
 */

import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us — Art Collection | Elephant Road Dhaka | Hotline 01779-650265",
  description:
    "যোগাযোগ করুন Art Collection-এর সাথে। Hotline & WhatsApp: 01779-650265. শোরুম: গ্রিন স্মরণিকা গলি ৩৬২, ফ্লোর ৫, এলিফ্যান্ট রোড, ঢাকা-১২১৬।",
};

const contactDetails = [
  {
    icon: MessageCircle,
    label: "WhatsApp & Instant Order",
    value: BUSINESS.PHONE,
    href: BUSINESS.WHATSAPP_LINK,
    note: "সকাল ১০:০০ – রাত ১০:০০ (দ্রুততম রেসপন্স ও সরাসরি অর্ডার)",
  },
  {
    icon: Phone,
    label: "হটলাইন নম্বর",
    value: BUSINESS.PHONE,
    href: `tel:${BUSINESS.PHONE.replace(/[^0-9+]/g, "")}`,
    note: "যেকোনো প্রোডাক্টের স্টক ও অর্ডারের তথ্যের জন্য",
  },
  {
    icon: MessageCircle,
    label: "Facebook Official Page (124K+)",
    value: "facebook.com/ArtCollection",
    href: BUSINESS.FACEBOOK,
    note: "ইনবক্সে ছবি পাঠিয়ে সরাসরি অর্ডার করতে পারেন",
  },
  {
    icon: Mail,
    label: "ইমেইল",
    value: BUSINESS.EMAIL,
    href: `mailto:${BUSINESS.EMAIL}`,
    note: "rafsanrayhan786@gmail.com",
  },
  {
    icon: MapPin,
    label: "শোরুম ও প্রধান অফিস",
    value: BUSINESS.ADDRESS,
    href: null,
    note: "সারা দেশে ক্যাশ অন ডেলিভারি (হোম ডেলিভারি)",
  },
  {
    icon: Clock,
    label: "শোরুম ও হেল্পলাইন সময়",
    value: "সকাল ১০:০০টা – রাত ১০:০০টা (প্রতিদিন)",
    href: null,
    note: "২৪/৭ অনলাইন ওয়েবসাইট ও ফেসবুক মেসেঞ্জার খোলা",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FCF9FA]">
      {/* Hero Section */}
      <section className="relative h-[45vh] md:h-[52vh] overflow-hidden bg-black">
        <Image
          src="/mior-assets/banner.jpg"
          alt="Art Collection — যোগাযোগ করুন"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#831843]/50 to-black/90" />
        <div className="absolute inset-0 flex items-center justify-center flex-col text-center px-6">
          <span className="inline-block px-4 py-1.5 border border-pink-400/50 bg-white/10 text-pink-100 text-[11px] uppercase tracking-[0.24em] font-semibold rounded-full mb-4">
            🌸 আমাদের সাথে যোগাযোগ • CONTACT ART COLLECTION
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight mb-3 font-serif">
            Get In Touch
          </h1>
          <p className="text-pink-300 text-base md:text-lg font-bold tracking-[0.18em] uppercase font-sans">
            STYLE THAT SPEAKS WHO YOU ARE
          </p>
        </div>
      </section>

      {/* Tagline Strip */}
      <section className="bg-gradient-to-r from-[#BE185D] via-[#831843] to-[#6D28D9] py-4 px-6 text-center text-white">
        <p className="text-xs md:text-sm font-semibold tracking-wide font-sans">
          🌸 দ্রুত অর্ডারের জন্য হটলাইন ও WhatsApp ({BUSINESS.PHONE}) অথবা ফেসবুক ইনবক্সে যোগাযোগ করুন 🌸
        </p>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: Contact Details */}
            <div className="space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold mb-3">
                  যোগাযোগের মাধ্যম
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4 font-serif">
                  আমরা আপনার প্রতিটি প্রশ্নের
                  <br />
                  <span className="italic font-normal text-[#BE185D]">উত্তর দিতে প্রস্তুত</span>
                </h2>
                <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-sans">
                  Art Collection-এর যেকোনো এক্সক্লুসিভ থ্রি-পিস, গঙ্গা সিল্ক-কটন, রংরীতি মোডাল স্যুট অর্ডার করতে অথবা এলিফ্যান্ট রোড শোরুমে আসতে যেকোনো সময় আমাদের কল বা মেসেজ দিন।
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-3.5">
                {contactDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-start gap-4 p-4 md:p-5 rounded-2xl bg-white border border-pink-100 hover:border-pink-300 hover:shadow-md transition-all group"
                  >
                    <div className="shrink-0 w-11 h-11 rounded-full bg-pink-50 flex items-center justify-center group-hover:bg-[#BE185D] transition-colors">
                      <detail.icon className="h-5 w-5 text-[#BE185D] group-hover:text-white transition-colors" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#BE185D] font-bold">
                        {detail.label}
                      </p>
                      {detail.href ? (
                        <a
                          href={detail.href}
                          target={detail.href.startsWith("http") ? "_blank" : undefined}
                          rel={detail.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm font-bold text-gray-900 hover:text-[#BE185D] transition-colors block"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <p className="text-sm font-bold text-gray-900">{detail.value}</p>
                      )}
                      <p className="text-xs text-gray-500">{detail.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Direct WhatsApp CTA Button */}
              <a
                href={BUSINESS.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 h-13 w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-[0.16em] rounded-full transition-all shadow-md active:scale-[0.99]"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                <span>WhatsApp-এ সরাসরি অর্ডার করুন ({BUSINESS.PHONE})</span>
              </a>
            </div>

            {/* Right: Message Form */}
            <div className="bg-white border border-pink-100 rounded-2xl p-7 md:p-9 shadow-md">
              <div className="mb-7">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-1 font-serif">মেসেজ পাঠান</h3>
                <p className="text-xs text-gray-500 font-sans">
                  আমরা অতি দ্রুত আপনার বার্তা পর্যালোচনা করে উত্তর দিব।
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

