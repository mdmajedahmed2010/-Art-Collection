"use client";

/**
 * Art Collection — Header Component
 * Elephant Road, Dhaka | Premium Women's Fashion & Boutique 3-Piece Suits
 * Brand Color System: Vivid Magenta (#E11D74) & Royal Purple (#7C3AED)
 */

import Link from "next/link";
import Image from "next/image";
import { User, X, MessageCircle, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { MobileNav } from "./mobile-nav";
import { CartButton } from "./cart-button";
import { SearchBar } from "./search-bar";
import { MegaMenu } from "../storefront/mega-menu";
import { BUSINESS } from "@/lib/constants";

const navLinks = [
  { href: "/products", label: "All Collections" },
  { href: "/collections/exclusive-three-piece-sets", label: "Exclusive 3-Piece" },
  { href: "/collections/ganga-festive-silk-cotton", label: "Ganga Festive" },
  { href: "/collections/rangriti-modal-handwork", label: "Rangriti Modal" },
  { href: "/collections/shibori-tie-dye", label: "Shibori Tie-Dye" },
  { href: "/collections/handblock-floral-cotton", label: "Handblock Cotton" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const megaMenuData: Record<
  string,
  {
    categories: { label: string; href: string }[];
    styles: { label: string; href: string }[];
    featured: { title: string; subtitle: string; image: string; href: string };
  }
> = {
  "Exclusive 3-Piece": {
    categories: [
      { label: "Shop All 3-Piece Sets", href: "/collections/exclusive-three-piece-sets" },
      { label: "Maroon Floral Block & Embroidered Suit", href: "/products/art-collection-maroon-floral-block-embroidered-cotton-3piece" },
      { label: "Black Kalamkari Hand-Embroidered Suit", href: "/products/exclusive-black-kalamkari-floral-jaal-hand-embroidered-3piece" },
      { label: "Neelam Royal Blue Floral Suite", href: "/products/art-collection-neelam-royal-blue-floral-handblock-3piece" },
    ],
    styles: [
      { label: "Pure Cotton Malmal Dupatta", href: "/collections/exclusive-three-piece-sets" },
      { label: "Zari & Thread Neck Embroidery", href: "/collections/exclusive-three-piece-sets" },
      { label: "All-Over Jaal Block Print", href: "/collections/exclusive-three-piece-sets" },
    ],
    featured: {
      title: "Art Collection Signature 3-Piece",
      subtitle: "প্রিমিয়াম কটন ও সিল্ক ফেব্রিকের সাথে আকর্ষণীয় ওড়না — শুরু মাত্র ৳১,৪৫০ থেকে",
      image: "/mior-assets/782997782_1094590862937734_5788160962038106409_n.jpg",
      href: "/collections/exclusive-three-piece-sets",
    },
  },
  "Ganga Festive": {
    categories: [
      { label: "Shop All Ganga Suits", href: "/collections/ganga-festive-silk-cotton" },
      { label: "Crimson Red Embroidered Suit", href: "/products/ganga-premium-crimson-red-embroidered-silk-cotton-suit" },
      { label: "Teal Green Silk-Cotton Suite", href: "/products/ganga-teal-green-embroidered-silk-cotton-3piece-suit" },
      { label: "Magenta Pink Festive Suit", href: "/products/ganga-magenta-pink-embroidered-festive-suit-leheriya-dupatta" },
    ],
    styles: [
      { label: "Silk-Cotton with Pearl & Sequin Work", href: "/collections/ganga-festive-silk-cotton" },
      { label: "Organza / Silk Leheriya Striped Dupatta", href: "/collections/ganga-festive-silk-cotton" },
    ],
    featured: {
      title: "Ganga Festive Silk-Cotton Edition",
      subtitle: "আভিজাত্য ও ঐতিহ্যের মেলবন্ধনে গঙ্গা প্রিমিয়াম এম্ব্রয়ডারি কালেকশন",
      image: "/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg",
      href: "/collections/ganga-festive-silk-cotton",
    },
  },
  "Rangriti Modal": {
    categories: [
      { label: "Shop All Rangriti Modal", href: "/collections/rangriti-modal-handwork" },
      { label: "Olive Ochre Digital Print with Swarovski", href: "/products/rangriti-pure-viscose-modal-olive-ochre-digital-print-swarovski" },
      { label: "Midnight Navy Blue Handwork Suit", href: "/products/rangriti-midnight-navy-blue-pure-viscose-modal-handwork-suit" },
    ],
    styles: [
      { label: "Pure Viscose Modal Digital Print", href: "/collections/rangriti-modal-handwork" },
      { label: "Chinon Chiffon Dupatta with Foil/Mirror", href: "/collections/rangriti-modal-handwork" },
    ],
    featured: {
      title: "Rangriti Modal Swarovski Edition",
      subtitle: "সফট ও গ্লেসি ভিসকোস মোডাল ফেব্রিকের সাথে সোয়ারভস্কি স্টোনের নিখুঁত কাজ",
      image: "/mior-assets/783508069_3558163711025317_3439035780817239990_n.jpg",
      href: "/collections/rangriti-modal-handwork",
    },
  },
};

export function Header({ settings = {} }: { settings?: Record<string, unknown> }) {
  const [showAnnouncement, setShowAnnouncement] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem("art_collection_announcement_dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => setShowAnnouncement(true), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissAnnouncement = () => {
    setShowAnnouncement(false);
    localStorage.setItem("art_collection_announcement_dismissed", "true");
  };

  const announcementText =
    "✨ সারা দেশে ক্যাশ অন ডেলিভারি (COD) ✅ | দেখে নেওয়ার সুযোগ | হটলাইন ও হোয়াটসঅ্যাপ: " +
    BUSINESS.PHONE +
    " | ঢাকা সিটিতে ডেলিভারি চার্জ মাত্র ৳৮০";

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/90 border-b border-pink-100 shadow-xs transition-all duration-300">
      {/* Brand Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-gradient-to-r from-[#BE185D] via-[#E11D74] to-[#7C3AED] text-white text-center text-[10px] md:text-[11px] font-medium tracking-wide py-2 px-4 relative">
          <div className="container mx-auto flex items-center justify-center gap-2 truncate">
            <span className="shrink-0 text-yellow-300 font-bold">🌸</span>
            <span className="md:hidden truncate">সারা দেশে ক্যাশ অন ডেলিভারি ✅ • দেখে নিন • হটলাইন: {BUSINESS.PHONE}</span>
            <span className="hidden md:inline">{announcementText}</span>
            <span className="shrink-0 text-yellow-300 font-bold">🌸</span>
          </div>
          <button
            onClick={dismissAnnouncement}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white transition-colors p-1"
            aria-label="Close announcement"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="relative">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 xl:px-12 static">
          <div className="flex h-[72px] items-center justify-between gap-2 lg:gap-4">
            {/* Left: Mobile menu + Brand Logo + Name */}
            <div className="flex items-center gap-2.5 md:gap-3 shrink-0">
              <MobileNav links={navLinks} />
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="relative">
                  <Image
                    src={typeof settings?.store_logo === "string" && settings.store_logo ? settings.store_logo : "/mior-assets/logo.jpg"}
                    alt="Art Collection"
                    width={46}
                    height={46}
                    className="h-11 w-11 object-cover rounded-full ring-2 ring-[#E11D74]/40 group-hover:ring-[#E11D74] transition-all duration-300 shadow-sm"
                  />
                </div>
                <div className="hidden sm:block">
                  <p className="text-[15px] font-extrabold tracking-[0.12em] text-[#BE185D] leading-tight uppercase font-serif">
                    ART COLLECTION
                  </p>
                  <p className="text-[8px] font-semibold tracking-[0.22em] text-[#7C3AED] uppercase">
                    WOMEN'S FASHION
                  </p>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-3 xl:gap-4.5 2xl:gap-6 static overflow-x-hidden" aria-label="Main navigation">
              {navLinks.map((link) => {
                const hasMegaMenu = link.label in megaMenuData;
                const menu = megaMenuData[link.label];

                if (hasMegaMenu && menu) {
                  return (
                    <MegaMenu key={link.href} label={link.label} href={link.href} data={menu} />
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    className="text-[11px] xl:text-[12px] font-semibold uppercase tracking-[0.08em] text-gray-800 hover:text-[#BE185D] py-6 block transition-colors whitespace-nowrap shrink-0 relative after:absolute after:bottom-1.5 after:left-0 after:w-full after:h-[2px] after:bg-gradient-to-r after:from-[#E11D74] after:to-[#7C3AED] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Hotline + WhatsApp + Search + Cart + User */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <a
                href={`tel:${BUSINESS.PHONE}`}
                className="hidden 2xl:inline-flex items-center gap-1 text-gray-700 hover:text-[#BE185D] text-[11px] font-medium transition-colors px-2 py-1"
                title="Call Hotline"
              >
                <Phone className="h-3.5 w-3.5 text-[#BE185D]" />
                <span>{BUSINESS.PHONE}</span>
              </a>

              <a
                href={BUSINESS.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] hover:from-[#9D174D] hover:to-[#6D28D9] text-white text-[11px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full transition-all shadow-xs shrink-0 whitespace-nowrap"
                title="Chat on WhatsApp"
              >
                <MessageCircle className="h-3.5 w-3.5 text-white" />
                <span>WhatsApp</span>
              </a>
              <SearchBar />
              <CartButton />
              <Link
                href="/account"
                className="flex items-center justify-center size-9 rounded-full text-gray-700 hover:text-[#BE185D] hover:bg-pink-50 transition-all shrink-0"
                aria-label="My account"
              >
                <User className="h-4.5 w-4.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

