/* eslint-disable */
"use client";

/**
 * Art Collection — Home UI Orchestrator
 * Elephant Road, Dhaka | Premium Women's Fashion & Boutique 3-Piece Sets
 * Dhaka, Bangladesh — Cash on Delivery Nationwide
 * All images served from /public/mior-assets/
 */

import { HeroSlider, type HeroSlide } from "@/components/home/hero-slider";
import { TrustBadges } from "@/components/home/trust-badges";
import { CategoryGrid, type CategoryItem } from "@/components/home/category-grid";
import { NewArrivalsGrid, type ArrivalsProduct } from "@/components/home/new-arrivals-grid";
import { LookbookSection, type LookbookLook } from "@/components/home/lookbook-section";
import { CollectionsShowcase, type CollectionShowcaseItem } from "@/components/home/collections-showcase";
import { TestimonialsCarousel, type Testimonial } from "@/components/home/testimonials-carousel";
import { EditorialSection } from "@/components/home/editorial-section";
import { ASSETS } from "@/lib/demo-data";

/* ──────────────── Static Data — Art Collection ──────────────── */

// Hero slides featuring authentic Art Collection imagery
const heroSlides: HeroSlide[] = [
  {
    image: ASSETS.banner,
    title: "STYLE THAT SPEAKS WHO YOU ARE",
    subtitle:
      "মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 এক্সক্লুসিভ থ্রি-পিস, গঙ্গা প্রিমিয়াম সিল্ক-কটন এবং রংরীতি ভিসকোস মোডাল কালেকশন।",
    link: "/products",
    overline: "TRENDY FASHION • PREMIUM QUALITY",
    color: "from-black/80",
  },
  {
    image: ASSETS.gangaCrimson,
    title: "GANGA FESTIVE SILK-COTTON",
    subtitle:
      "আভিজাত্য ও ঐতিহ্যের মেলবন্ধনে গঙ্গা প্রিমিয়াম এম্ব্রয়ডারি ৩-পিস স্যুট ও আকর্ষণীয় লেহেরিয়া ওড়না।",
    link: "/products/ganga-premium-crimson-red-embroidered-silk-cotton-suit",
    overline: "GANGA LUXURY SUITS",
    color: "from-[#831843]/85",
  },
  {
    image: ASSETS.rangritiOlive,
    title: "RANGRITI MODAL SWAROVSKI",
    subtitle:
      "অরিজিনাল ভিসকোস মোডাল ডিজিটাল প্রিন্ট ও নিখুঁত সোয়ারভস্কি স্টোন হ্যান্ডওয়ার্ক কালেকশন।",
    link: "/products/rangriti-pure-viscose-modal-olive-ochre-digital-print-swarovski",
    overline: "RANGRITI BOUTIQUE",
    color: "from-[#4C1D95]/85",
  },
  {
    image: ASSETS.kalamkariBlack,
    title: "EXCLUSIVE BLACK KALAMKARI",
    subtitle:
      "কালো লাক্সারি সুতি কাপড়ে ফ্লোরাল জাল হ্যান্ড-এম্ব্রয়ডারি ও অল-ওভার প্রিন্টেড মলমল ওড়না — কোড D-4475।",
    link: "/products/exclusive-black-kalamkari-floral-jaal-hand-embroidered-3piece",
    overline: "EXCLUSIVE 3-PIECE",
    color: "from-black/85",
  },
];

// Verified Customer Reviews — Art Collection
const testimonials: Testimonial[] = [
  {
    quote:
      "Ganga Crimson Red থ্রি-পিসটা হাতে পেয়ে অসম্ভব ভালো লেগেছে! কাপড়ের কোয়ালিটি অত্যন্ত প্রিমিয়াম আর ওড়নাটা দারুণ গর্জিয়াস। ডেলিভারি ম্যানের সামনে দেখে পেমেন্ট করতে পেরেছি।",
    author: "Nusrat Jahan",
    designation: "Verified Buyer — Dhanmondi, Dhaka",
    stars: 5,
  },
  {
    quote:
      "রংরীতি ভিসকোস মোডাল ড্রেসটার সোয়ারভস্কি স্টোন আর কালার কম্বিনেশন একদম ছবির মতোই চমৎকার। এলিফ্যান্ট রোডের শোরুম থেকে নেওয়া বিশ্বাসযোগ্য কোয়ালিটি।",
    author: "Tasnim Anika",
    designation: "Verified Buyer — Uttara, Dhaka",
    stars: 5,
  },
  {
    quote:
      "Shibori Tie-Dye ড্রেসটির মিরর ওয়ার্ক এবং ওড়নার কালার ব্রাইট ও সফট। মাত্র ২ দিনেই চট্টগ্রামে ক্যাশ অন ডেলিভারিতে সুন্দরভাবে পেয়েছি।",
    author: "Sadia Rahman",
    designation: "Verified Buyer — Chittagong",
    stars: 5,
  },
  {
    quote:
      "Black Kalamkari থ্রি-পিসটা অসম্ভব মার্জিত। কাপড়ের বুনন সুতি এবং গরমে পরার জন্য পারফেক্ট। Art Collection এর কাস্টমার সার্ভিস ও হোয়াটসঅ্যাপ রেসপন্স অনেক ফাস্ট।",
    author: "Farhana Chowdhury",
    designation: "Verified Buyer — Sylhet",
    stars: 5,
  },
];

/* ──────────────── Main Component ──────────────── */

export function HomeUI({
  dbProducts,
  dbCategories,
}: {
  dbProducts: any[];
  dbCategories: any[];
}) {
  const localCategoryImages: string[] = [
    ASSETS.maroonBlock,
    ASSETS.gangaCrimson,
    ASSETS.rangritiOlive,
    ASSETS.shiboriYellow,
    ASSETS.gangaTeal,
    ASSETS.gangaPink,
  ];

  /* ── Map DB categories OR use Art Collection defaults ── */
  const defaultCategories: CategoryItem[] = [
    {
      name: "Exclusive 3-Piece Sets",
      slug: "exclusive-three-piece-sets",
      productCount: 6,
      image: ASSETS.maroonBlock,
    },
    {
      name: "Ganga Festive Silk-Cotton",
      slug: "ganga-festive-silk-cotton",
      productCount: 5,
      image: ASSETS.gangaCrimson,
    },
    {
      name: "Rangriti Modal Handwork",
      slug: "rangriti-modal-handwork",
      productCount: 4,
      image: ASSETS.rangritiOlive,
    },
    {
      name: "Shibori & Tie-Dye",
      slug: "shibori-tie-dye",
      productCount: 3,
      image: ASSETS.shiboriYellow,
    },
    {
      name: "Handblock Floral Cotton",
      slug: "handblock-floral-cotton",
      productCount: 4,
      image: ASSETS.kalamkariBlack,
    },
    {
      name: "Festive Party Boutique",
      slug: "festive-party-boutique",
      productCount: 5,
      image: ASSETS.gangaPink,
    },
  ];

  const mappedCategories: CategoryItem[] =
    dbCategories && dbCategories.length > 0
      ? dbCategories.map((c: any, i: number) => ({
          name: c.name,
          slug: c.slug,
          productCount: c._count?.products ?? 0,
          image: c.image || localCategoryImages[i % localCategoryImages.length],
        }))
      : defaultCategories;

  /* ── Map DB products OR use Art Collection defaults ── */
  const defaultProducts: ArrivalsProduct[] = [
    {
      id: "ac-p1",
      name: "Ganga Premium Crimson Red Embroidered Silk-Cotton Suit",
      category: "Ganga Festive Silk-Cotton",
      price: 2250,
      compareAtPrice: 2800,
      image: ASSETS.gangaCrimson,
      slug: "ganga-premium-crimson-red-embroidered-silk-cotton-suit",
      tag: "GANGA FESTIVE",
    },
    {
      id: "ac-p2",
      name: "Rangriti Pure Viscose Modal Olive Ochre Swarovski Suit",
      category: "Rangriti Modal Handwork",
      price: 1850,
      compareAtPrice: 2400,
      image: ASSETS.rangritiOlive,
      slug: "rangriti-pure-viscose-modal-olive-ochre-digital-print-swarovski",
      tag: "SWAROVSKI WORK",
    },
    {
      id: "ac-p3",
      name: "Exclusive Black Kalamkari Hand-Embroidered 3-Piece Suit (D-4475)",
      category: "Exclusive 3-Piece Sets",
      price: 1650,
      compareAtPrice: 2100,
      image: ASSETS.kalamkariBlack,
      slug: "exclusive-black-kalamkari-floral-jaal-hand-embroidered-3piece",
      tag: "BESTSELLER",
    },
    {
      id: "ac-p4",
      name: "Sun Yellow & Cyan Shibori Tie-Dye Mirror Work 3-Piece (D-4443)",
      category: "Shibori & Tie-Dye",
      price: 1250,
      compareAtPrice: 1550,
      image: ASSETS.shiboriYellow,
      slug: "sun-yellow-cyan-shibori-tie-dye-mirror-work-3piece",
      tag: "HOT DEAL",
    },
    {
      id: "ac-p5",
      name: "Ganga Teal Green Embroidered Silk-Cotton 3-Piece Suit",
      category: "Ganga Festive Silk-Cotton",
      price: 2250,
      compareAtPrice: 2800,
      image: ASSETS.gangaTeal,
      slug: "ganga-teal-green-embroidered-silk-cotton-3piece-suit",
      tag: "EXCLUSIVE",
    },
    {
      id: "ac-p6",
      name: "Art Collection Maroon Floral Block & Embroidered Cotton 3-Piece",
      category: "Exclusive 3-Piece Sets",
      price: 1450,
      compareAtPrice: 1850,
      image: ASSETS.maroonBlock,
      slug: "art-collection-maroon-floral-block-embroidered-cotton-3piece",
      tag: "POPULAR",
    },
    {
      id: "ac-p7",
      name: "Ganga Magenta Pink Embroidered Festive Suit with Leheriya Dupatta",
      category: "Ganga Festive Silk-Cotton",
      price: 2250,
      compareAtPrice: 2800,
      image: ASSETS.gangaPink,
      slug: "ganga-magenta-pink-embroidered-festive-suit-leheriya-dupatta",
      tag: "FESTIVE BOUTIQUE",
    },
    {
      id: "ac-p8",
      name: "Rangriti Midnight Navy Blue Pure Viscose Modal Handwork Suit",
      category: "Rangriti Modal Handwork",
      price: 1850,
      compareAtPrice: 2400,
      image: ASSETS.rangritiNavy,
      slug: "rangriti-midnight-navy-blue-pure-viscose-modal-handwork-suit",
      tag: "LUXURY MODAL",
    },
  ];

  const mappedProducts: ArrivalsProduct[] =
    dbProducts && dbProducts.length > 0
      ? dbProducts.map((p: any) => {
          const img = p.variants?.[0]?.images?.[0] || ASSETS.gangaCrimson;
          const pPrice = Number(p.variants?.[0]?.price ?? p.basePrice);
          return {
            id: p.id,
            name: p.name,
            category: p.category?.name || "Art Collection",
            price: pPrice,
            compareAtPrice: Math.round(pPrice * 1.25),
            image: img,
            slug: p.slug,
          };
        })
      : defaultProducts;

  /* ── Lookbook section ── */
  const lookbookLooks: LookbookLook[] = [
    {
      id: "lb-1",
      image: ASSETS.gangaCrimson,
      title: "Ganga Crimson Red Silk-Cotton",
      subtitle: "Crimson Red Embroidered Suit with Leheriya Dupatta",
      slug: "ganga-premium-crimson-red-embroidered-silk-cotton-suit",
      price: 2250,
      tag: "GANGA FESTIVE",
    },
    {
      id: "lb-2",
      image: ASSETS.rangritiOlive,
      title: "Rangriti Modal Swarovski Edition",
      subtitle: "Olive Ochre Digital Print with Swarovski Stone Work",
      slug: "rangriti-pure-viscose-modal-olive-ochre-digital-print-swarovski",
      price: 1850,
      tag: "MODAL SWAROVSKI",
    },
    {
      id: "lb-3",
      image: ASSETS.shiboriYellow,
      title: "Sun Yellow & Cyan Shibori Tie-Dye",
      subtitle: "Vibrant Summer Tie-Dye with Real Mirror Work (D-4443)",
      slug: "sun-yellow-cyan-shibori-tie-dye-mirror-work-3piece",
      price: 1250,
      tag: "SHIBORI MIRROR",
    },
  ];

  /* ── Collections showcase ── */
  const allCollections: CollectionShowcaseItem[] = [
    {
      title: "Exclusive 3-Piece Sets",
      image: ASSETS.maroonBlock,
      href: "/collections/exclusive-three-piece-sets",
      tag: "SIGNATURE COLLECTION",
    },
    {
      title: "Ganga Festive Silk-Cotton",
      image: ASSETS.gangaCrimson,
      href: "/collections/ganga-festive-silk-cotton",
      tag: "PREMIUM GANGA",
    },
    {
      title: "Rangriti Modal Handwork",
      image: ASSETS.rangritiOlive,
      href: "/collections/rangriti-modal-handwork",
      tag: "SWAROVSKI & MODAL",
    },
    {
      title: "Shibori & Tie-Dye",
      image: ASSETS.shiboriYellow,
      href: "/collections/shibori-tie-dye",
      tag: "SUMMER MIRROR WORK",
    },
    {
      title: "Handblock Floral Cotton",
      image: ASSETS.kalamkariBlack,
      href: "/collections/handblock-floral-cotton",
      tag: "MALMAL DUPATTA",
    },
    {
      title: "Festive & Party Boutique",
      image: ASSETS.gangaPink,
      href: "/collections/festive-party-boutique",
      tag: "BOUTIQUE EDIT",
    },
  ];

  return (
    <div className="flex flex-col bg-[#FCF9FA] overflow-hidden">
      {/* 1. HERO — Eager loaded */}
      <HeroSlider slides={heroSlides} />

      {/* 2. TRUST BADGES — Lightweight */}
      <TrustBadges />

      {/* 3. CATEGORY GRID */}
      <CategoryGrid categories={mappedCategories} />

      {/* 4. NEW ARRIVALS */}
      <NewArrivalsGrid products={mappedProducts} />

      {/* 5. LOOKBOOK */}
      <LookbookSection looks={lookbookLooks} />

      {/* 6. ALL COLLECTIONS */}
      <CollectionsShowcase collections={allCollections} />

      {/* 7. TESTIMONIALS */}
      <TestimonialsCarousel testimonials={testimonials} />

      {/* 8. EDITORIAL / BRAND STORY */}
      <EditorialSection />
    </div>
  );
}

