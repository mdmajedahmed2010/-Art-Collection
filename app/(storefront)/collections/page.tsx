/**
 * Art Collection — All Collections Page
 * Route: /collections
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ASSETS } from "@/lib/demo-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Collections — Art Collection | Women's Fashion & Boutique Suits",
  description:
    "Explore exclusive Art Collection boutique categories — Exclusive 3-Piece Sets, Ganga Festive Silk-Cotton, Rangriti Modal Handwork, Shibori & Tie-Dye, Handblock & Floral Cotton.",
};

export default async function CollectionsPage() {
  const curatedCollections = [
    {
      title: "Exclusive 3-Piece Sets",
      image: ASSETS.product2,
      href: "/collections/exclusive-three-piece-sets",
      tag: "HAND EMBROIDERED",
      desc: "হাতে কাশ্মীরি সুতার কাজ, কালামকারি ফ্লোরাল নকশা ও নিখুঁত প্যানেল কারুকাজে তৈরি এক্সক্লুসিভ থ্রি-পিস কালেকশন।",
    },
    {
      title: "Ganga Festive Silk-Cotton",
      image: ASSETS.product5,
      href: "/collections/ganga-festive-silk-cotton",
      tag: "LUXURY SILK",
      desc: "আভিজাত্যে ভরপুর গঙ্গা প্রিমিয়াম সিল্ক-কটন স্যুট, সাথে গর্জিয়াস মাল্টিকালার লেহেরিয়া স্ট্রাইপড ওড়না।",
    },
    {
      title: "Rangriti Modal Handwork",
      image: ASSETS.product4,
      href: "/collections/rangriti-modal-handwork",
      tag: "SWAROVSKI STONES",
      desc: "রংরীতি পিওর ভিসকোস মোডাল ডিজিটাল প্রিন্ট ও ফ্রন্ট ইয়োকে আসল সোয়ারভস্কি স্টোন কাটওয়ার্কের নিখুঁত কাজ।",
    },
    {
      title: "Shibori & Tie-Dye",
      image: ASSETS.product3,
      href: "/collections/shibori-tie-dye",
      tag: "REAL MIRROR WORK",
      desc: "সামার স্পেশাল সানশাইন ইয়েলো ও সিয়ান ব্লু শেডের পিওর সুতি শিবোরি টাই-ডাই ও রিয়েল মিরর কারুকাজ।",
    },
    {
      title: "Handblock & Floral Cotton",
      image: ASSETS.product1,
      href: "/collections/handblock-floral-cotton",
      tag: "100% PURE COTTON",
      desc: "আর্ট কালেকশনের সিগনেচার ফ্লোরাল হ্যান্ডব্লক ও প্রিমিয়াম সুতি ড্রেস, সারাদিনের ব্যবহারের জন্য ১০০% আরামদায়ক।",
    },
    {
      title: "Festive & Party Boutique",
      image: ASSETS.surkh,
      href: "/collections/festive-party-boutique",
      tag: "PARTY WEAR",
      desc: "যেকোনো বিয়ে ও উৎসবের অনুষ্ঠানের জন্য গর্জিয়াস জরি ও সুতার কারুকাজ খচিত পার্টি থ্রি-পিস সেট।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCF9FA]">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <Breadcrumb items={[{ label: "All Collections" }]} />

        <div className="mt-6 mb-10 text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 bg-pink-100 text-[#BE185D] text-[10px] font-bold uppercase tracking-widest rounded-full">
            🌸 ART COLLECTION CATALOGUE 🌸
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 font-serif">
            Signature Collections
          </h1>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-sans">
            মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই অর্ডার করুন এলিফ্যান্ট রোডের সেরা ড্রেস কালেকশন।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {curatedCollections.map((col) => (
            <Link
              key={col.title}
              href={col.href}
              className="group relative overflow-hidden rounded-2xl border border-pink-200 bg-white shadow-xs hover:shadow-xl transition-all duration-500 flex flex-col hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#FFF5F8]">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-2.5 py-1 bg-black/75 text-pink-200 text-[9px] font-bold uppercase tracking-widest rounded-full backdrop-blur-xs">
                    {col.tag}
                  </span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h2 className="text-lg md:text-xl font-bold text-gray-900 font-serif group-hover:text-[#BE185D] transition-colors">
                    {col.title}
                  </h2>
                  <p className="text-xs text-gray-600 leading-relaxed font-sans mt-1">
                    {col.desc}
                  </p>
                </div>
                <div className="pt-2 border-t border-pink-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#BE185D] uppercase tracking-wider group-hover:underline">
                    View Catalog →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

