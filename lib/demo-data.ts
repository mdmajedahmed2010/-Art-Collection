/**
 * Art Collection — Demo Product Data & Catalog
 * Elephant Road, Dhaka, Bangladesh — Premium Women's Fashion & Boutique 3-Piece Sets
 * Nationwide Delivery (Cash on Delivery Available Across Bangladesh)
 * All images served from /mior-assets/
 */

import type { ProductCardProps } from "@/components/product/product-card";

// ═══════════════════════════════════════════
// Art Collection Asset image paths (local, /mior-assets/)
// ═══════════════════════════════════════════
export const ASSETS = {
  logo: "/mior-assets/logo.jpg",
  banner: "/mior-assets/banner.jpg",
  heroImage: "/mior-assets/banner.jpg",
  // Real Products from Art Collection Facebook Page & Assets
  product1: "/mior-assets/782997782_1094590862937734_5788160962038106409_n.jpg", // Maroon Floral Block 3-Piece
  product2: "/mior-assets/785605734_1094616886268465_7708199620250584940_n.jpg", // Black Kalamkari Hand Embroidered
  product3: "/mior-assets/777381828_1063662606565191_8866179981584888045_n.jpg", // Sun Yellow Cyan Shibori Mirror Work
  product4: "/mior-assets/783508069_3558163711025317_3439035780817239990_n.jpg", // Rangriti Olive Ochre Modal Digital Print
  product5: "/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg", // Ganga Crimson Red Silk-Cotton Leheriya
  product6: "/mior-assets/786828192_1093768629686624_8400381698088689369_n.jpg", // Ganga Teal Green Silk-Cotton Suite
  product7: "/mior-assets/786829703_2587695715019631_2187737892078448007_n.jpg", // Rangriti Navy Blue Modal Handwork
  product8: "/mior-assets/786994385_1093768779686609_6095072792894051328_n.jpg", // Ganga Mustard Yellow Floral Thread Pearl
  product9: "/mior-assets/787060006_1093768789686608_2965329204558501084_n.jpg", // Ganga Magenta Pink Festive Suit
  product10: "/mior-assets/788017445_1094590916271062_8579927697076308231_n.jpg", // Classic Maroon Floral Summer Cotton
  // Aliases for Lookbook & Featured Showcase
  gangaCrimson: "/mior-assets/786756270_1093768696353284_6177034210908239542_n.jpg",
  gangaTeal: "/mior-assets/786828192_1093768629686624_8400381698088689369_n.jpg",
  rangritiOlive: "/mior-assets/783508069_3558163711025317_3439035780817239990_n.jpg",
  rangritiNavy: "/mior-assets/786829703_2587695715019631_2187737892078448007_n.jpg",
  shiboriYellow: "/mior-assets/777381828_1063662606565191_8866179981584888045_n.jpg",
  maroonBlock: "/mior-assets/782997782_1094590862937734_5788160962038106409_n.jpg",
  kalamkariBlack: "/mior-assets/785605734_1094616886268465_7708199620250584940_n.jpg",
  gangaPink: "/mior-assets/787060006_1093768789686608_2965329204558501084_n.jpg",
  mauve: "/mior-assets/738438434_959496577120545_3214349978115459599_n.jpg",
  scarlet: "/mior-assets/739252283_959496030453933_6290624004292307020_n.jpg",
  neelam: "/mior-assets/739276850_959496260453910_8757147333218179909_n.jpg",
  surkh: "/mior-assets/739509077_959496377120565_8731712860465339459_n.jpg",
  asmani: "/mior-assets/741106277_959496210453915_1004162692898065731_n.jpg",
  lalKhadi: "/mior-assets/761462491_980429725027230_7704742388722992476_n.jpg",
  poramati: "/mior-assets/762629699_17932183848359926_8379276194330004516_n.jpg",
  basanti: "/mior-assets/778569333_997141996689336_3508406905780794983_n.jpg",
};

// ═══════════════════════════════════════════
// Product Categories — Art Collection
// ═══════════════════════════════════════════
export const CATEGORIES = [
  {
    name: "Exclusive 3-Piece Sets",
    slug: "exclusive-three-piece-sets",
    description: "প্রিমিয়াম সুতি ও সিল্কের আকর্ষণীয় ডিজাইনার ৩-পিস কালেকশন — কামিজ, সালোয়ার ও ওড়না।",
    image: ASSETS.product1,
    productCount: 12,
  },
  {
    name: "Ganga Festive Silk-Cotton",
    slug: "ganga-festive-silk-cotton",
    description: "গঙ্গা ব্র্যান্ডের নিখুঁত সুতা, জরি ও মুক্তার এম্ব্রয়ডারি কাজের লাক্সারি সিল্ক-কটন স্যুট।",
    image: ASSETS.product5,
    productCount: 8,
  },
  {
    name: "Rangriti Modal Handwork",
    slug: "rangriti-modal-handwork",
    description: "পিওর ভিসকোস মোডাল ফেব্রিকের সাথে সোয়ারভস্কি স্টোন ও চিনন শিফন ডিজিটাল ওড়না।",
    image: ASSETS.product4,
    productCount: 6,
  },
  {
    name: "Shibori & Tie-Dye",
    slug: "shibori-tie-dye",
    description: "আর্টিসান শিবোরি টাই-ডাই ও রিয়েল মিরর ওয়ার্কের চমৎকার কালার কম্বিনেশন থ্রি-পিস।",
    image: ASSETS.product3,
    productCount: 6,
  },
  {
    name: "Handblock & Floral Cotton",
    slug: "handblock-floral-cotton",
    description: "আরামদায়ক সামার কটন ও ঐতিহ্যবাহী ব্লকের নজরকাড়া ফ্লোরাল প্রিন্ট কালেকশন।",
    image: ASSETS.product10,
    productCount: 10,
  },
  {
    name: "Festive & Party Boutique",
    slug: "festive-party-boutique",
    description: "বিয়ে, ঈদ ও যেকোনো উৎসবের জন্য গর্জিয়াস পার্টি ড্রেস ও এথনিক ওয়্যার।",
    image: ASSETS.product2,
    productCount: 8,
  },
];

// ═══════════════════════════════════════════
// Collections — Featured Curations
// ═══════════════════════════════════════════
export const FEATURED_COLLECTIONS = [
  {
    id: "col-eid-festive-2026",
    title: "Eid & Festive Glamour 2026",
    slug: "eid-festive-glamour-2026",
    subtitle: "Art Collection এর আকর্ষণীয় থ্রি-পিস ও ডিজাইনার পার্টি স্যুট — মাত্র ৮৫০/- থেকে শুরু!",
    image: ASSETS.banner,
    itemCount: 24,
  },
  {
    id: "col-ganga-signature",
    title: "Ganga Silk-Cotton Luxury Edition",
    slug: "ganga-silk-cotton-luxury-edition",
    subtitle: "মুক্তা ও জরির নিখুঁত কাজের সাথে প্রিমিয়াম লেহরিয়া ওড়নার এক্সক্লুসিভ কম্বিনেশন",
    image: ASSETS.product5,
    itemCount: 12,
  },
  {
    id: "col-rangriti-modal",
    title: "Rangriti Pure Modal Swarovski Edit",
    slug: "rangriti-pure-modal-swarovski-edit",
    subtitle: "ভিসকোস মোডাল ডিজিটাল প্রিন্ট ও চিনন শিফন ওড়নায় অভিজাত আভিজাত্যের ছোঁয়া",
    image: ASSETS.product4,
    itemCount: 8,
  },
];

// ═══════════════════════════════════════════
// All Products — Art Collection Real Catalog
// ═══════════════════════════════════════════
export const ALL_PRODUCTS: ProductCardProps[] = [
  {
    id: "ac-001",
    name: "Art Collection Maroon Floral Block & Embroidered Cotton 3-Piece",
    slug: "art-collection-maroon-floral-block-embroidered-cotton-3piece",
    price: 1450,
    compareAtPrice: 1850,
    image: ASSETS.product1,
    category: "Exclusive 3-Piece Sets",
    isNew: true,
  },
  {
    id: "ac-002",
    name: "Exclusive Black Kalamkari & Floral Jaal Hand-Embroidered 3-Piece (Code: D-4475)",
    slug: "exclusive-black-kalamkari-floral-jaal-hand-embroidered-3piece",
    price: 1650,
    compareAtPrice: 2100,
    image: ASSETS.product2,
    category: "Festive & Party Boutique",
    isNew: true,
  },
  {
    id: "ac-003",
    name: "Sun Yellow & Cyan Shibori Tie-Dye Real Mirror Work 3-Piece (Code: D-4443)",
    slug: "sun-yellow-cyan-shibori-tie-dye-real-mirror-work-3piece",
    price: 1250,
    compareAtPrice: 1550,
    image: ASSETS.product3,
    category: "Shibori & Tie-Dye",
    isNew: true,
  },
  {
    id: "ac-004",
    name: "Rangriti Pure Viscose Modal Olive Ochre Digital Print with Swarovski Work",
    slug: "rangriti-pure-viscose-modal-olive-ochre-digital-print-swarovski",
    price: 1850,
    compareAtPrice: 2400,
    image: ASSETS.product4,
    category: "Rangriti Modal Handwork",
    isNew: true,
  },
  {
    id: "ac-005",
    name: "Ganga Premium Crimson Red Embroidered Silk-Cotton Suit with Leheriya Dupatta",
    slug: "ganga-premium-crimson-red-embroidered-silk-cotton-suit",
    price: 2250,
    compareAtPrice: 2800,
    image: ASSETS.product5,
    category: "Ganga Festive Silk-Cotton",
    isNew: true,
  },
  {
    id: "ac-006",
    name: "Ganga Teal Green Embroidered Silk-Cotton 3-Piece Suit with Striped Dupatta",
    slug: "ganga-teal-green-embroidered-silk-cotton-3piece-suit",
    price: 2250,
    compareAtPrice: 2800,
    image: ASSETS.product6,
    category: "Ganga Festive Silk-Cotton",
    isNew: true,
  },
  {
    id: "ac-007",
    name: "Rangriti Midnight Navy Blue Pure Viscose Modal Handwork Suit with Chinon Dupatta",
    slug: "rangriti-midnight-navy-blue-pure-viscose-modal-handwork-suit",
    price: 1850,
    compareAtPrice: 2400,
    image: ASSETS.product7,
    category: "Rangriti Modal Handwork",
    isNew: true,
  },
  {
    id: "ac-008",
    name: "Ganga Mustard Yellow Floral Thread & Pearl Embroidered Suit",
    slug: "ganga-mustard-yellow-floral-thread-pearl-embroidered-suit",
    price: 2250,
    compareAtPrice: 2800,
    image: ASSETS.product8,
    category: "Ganga Festive Silk-Cotton",
    isNew: true,
  },
  {
    id: "ac-009",
    name: "Ganga Magenta Pink Embroidered Festive Suit with Leheriya Dupatta",
    slug: "ganga-magenta-pink-embroidered-festive-suit-leheriya-dupatta",
    price: 2250,
    compareAtPrice: 2800,
    image: ASSETS.product9,
    category: "Ganga Festive Silk-Cotton",
    isNew: true,
  },
  {
    id: "ac-010",
    name: "Art Collection Classic Maroon Floral Printed Summer Cotton 3-Piece",
    slug: "art-collection-classic-maroon-floral-printed-summer-cotton-3piece",
    price: 1450,
    compareAtPrice: 1850,
    image: ASSETS.product10,
    category: "Handblock & Floral Cotton",
    isNew: true,
  },
  {
    id: "ac-011",
    name: "Art Collection Mauve Pastel Floral Handblock Premium 3-Piece Set",
    slug: "art-collection-mauve-pastel-floral-handblock-premium-set",
    price: 1550,
    compareAtPrice: 1950,
    image: ASSETS.mauve,
    category: "Handblock & Floral Cotton",
  },
  {
    id: "ac-012",
    name: "Art Collection Scarlet Ruby Festive Blockprint Cotton Kurti Set",
    slug: "art-collection-scarlet-ruby-festive-blockprint-cotton-set",
    price: 1490,
    compareAtPrice: 1890,
    image: ASSETS.scarlet,
    category: "Exclusive 3-Piece Sets",
  },
  {
    id: "ac-013",
    name: "Art Collection Neelam Royal Blue Floral Handblock 3-Piece Suite",
    slug: "art-collection-neelam-royal-blue-floral-handblock-3piece",
    price: 1650,
    compareAtPrice: 2150,
    image: ASSETS.neelam,
    category: "Exclusive 3-Piece Sets",
  },
  {
    id: "ac-014",
    name: "Art Collection Surkh Festive Silk-Cotton Luxury Ensemble with Tassels",
    slug: "art-collection-surkh-festive-silk-cotton-luxury-ensemble",
    price: 1950,
    compareAtPrice: 2450,
    image: ASSETS.surkh,
    category: "Festive & Party Boutique",
  },
  {
    id: "ac-015",
    name: "Art Collection Asmani Slate Breeze Summer Cotton Casual 3-Piece",
    slug: "art-collection-asmani-slate-breeze-summer-cotton-casual-3piece",
    price: 1350,
    compareAtPrice: 1750,
    image: ASSETS.asmani,
    category: "Handblock & Floral Cotton",
  },
  {
    id: "ac-016",
    name: "Art Collection Basanti Sunshine Yellow Shibori Tie-Dye Festive Set",
    slug: "art-collection-basanti-sunshine-yellow-shibori-festive-set",
    price: 1390,
    compareAtPrice: 1790,
    image: ASSETS.basanti,
    category: "Shibori & Tie-Dye",
  },
];

// ═══════════════════════════════════════════
// Verified Customer Reviews — Art Collection
// ═══════════════════════════════════════════
export const REVIEWS = [
  {
    id: "rev-1",
    author: "Shaila Sharmin",
    rating: 5,
    date: "24 Feb 2026",
    comment:
      "Ganga এর Magenta Pink ড্রেসটা হাতে পেয়ে একদম মুগ্ধ! ছবির চেয়ে বাস্তবে কালার এবং মুক্তার এম্ব্রয়ডারি আরও সুন্দর। এলিফ্যান্ট রোড থেকে সেদিনই ডেলিভারি পেলাম। ধন্যবাদ আর্ট কালেকশন!",
    verified: true,
    location: "Dhanmondi, Dhaka",
    product: "Ganga Magenta Pink Embroidered Festive Suit",
  },
  {
    id: "rev-2",
    author: "Tania Akter",
    rating: 5,
    date: "18 Feb 2026",
    comment:
      "রংরীতির অলিভ ওকার ড্রেসটার ভিসকোস মোডাল ফেব্রিক খুবই সফট এবং গ্লেসি। ডেলিভারি ম্যানের সামনে দেখে পেমেন্ট করতে পারায় খুব নিশ্চিন্তে অর্ডার করতে পেরেছি। সারা দেশেই ক্যাশ অন ডেলিভারি দেওয়াটা দারুণ।",
    verified: true,
    location: "Uttara, Dhaka",
    product: "Rangriti Pure Viscose Modal Olive Ochre Digital Print",
  },
  {
    id: "rev-3",
    author: "Nusrat Jahan Riya",
    rating: 5,
    date: "10 Feb 2026",
    comment:
      "ফেসবুক পেজের ভিডিও দেখে Black Kalamkari থ্রি-পিসটা অর্ডার দিয়েছিলাম। নেকলাইনের সুতার কাজ আর ওড়নার প্রিন্ট অসাধারণ ক্লাসি। মাত্র ২ দিনে চট্টগ্রামে হোম ডেলিভারি পেয়েছি।",
    verified: true,
    location: "Chattogram",
    product: "Exclusive Black Kalamkari & Floral Jaal Hand-Embroidered 3-Piece",
  },
  {
    id: "rev-4",
    author: "Maimuna Ferdous",
    rating: 5,
    date: "04 Feb 2026",
    comment:
      "হলুদ-সায়ান শিবোরি মিরর ওয়ার্ক ড্রেসটা গায়ে হলুদের প্রোগ্রামে পরেছিলাম, সবাই প্রশংসা করেছে! কাপড় পিওর কটন হওয়ায় গরমের দিনেও পরতে খুবই আরামদায়ক।",
    verified: true,
    location: "Sylhet",
    product: "Sun Yellow & Cyan Shibori Tie-Dye Real Mirror Work 3-Piece",
  },
  {
    id: "rev-5",
    author: "Farhana Islam",
    rating: 5,
    date: "28 Jan 2026",
    comment:
      "Art Collection এর ড্রেসের কোয়ালিটি নিয়ে কোনো সন্দেহ নেই। ফেসবুক পেজে ইনবক্স করার পর খুব দ্রুত রেসপন্স পেয়েছিলাম এবং সাইজ অনুযায়ী সুন্দর ফিনিশিং পেয়েছি।",
    verified: true,
    location: "Mirpur, Dhaka",
    product: "Art Collection Maroon Floral Block & Embroidered Cotton 3-Piece",
  },
];

// ═══════════════════════════════════════════
// Brand Story & Highlights — Art Collection
// ═══════════════════════════════════════════
export const BRAND_STORY = {
  title: "Style That Speaks Who You Are",
  subtitle: "Fashion That Makes You Shine",
  established: "Elephant Road, Dhaka, Bangladesh",
  story:
    "Art Collection হলো বাংলাদেশের আধুনিক ফ্যাশনসচেতন নারীদের জন্য এক অনন্য ঠিকানা। আমরা মেয়েদের পোশাকে নতুনত্বের ছোঁয়া ও আভিজাত্য এনে দিতে প্রতিশ্রুতবদ্ধ। গঙ্গা (Ganga), রংরীতি (Rangriti), পিওর ভিসকোস মোডাল, ঐতিহ্যবাহী হ্যান্ডব্লক ও এক্সক্লুসিভ শিবোরি টাই-ডাই থেকে শুরু করে আমাদের প্রতিটি থ্রি-পিস এবং বুটিক কালেকশন অত্যন্ত যত্ন সহকারে কিউরেট করা হয়। সারা বাংলাদেশে দ্রুততম সময়ে ক্যাশ অন ডেলিভারি এবং ডেলিভারির সময় দেখে নেওয়ার সুবিধার মাধ্যমে ১২৪,০০০+ আপুদের ভালোবাসায় আমরা প্রতিনিয়ত এগিয়ে চলেছি।",
  pillars: [
    {
      title: "সারা দেশে ক্যাশ অন ডেলিভারি",
      desc: "কোনো অগ্রিম পেমেন্ট ছাড়াই সারা বাংলাদেশের ৬৪টি জেলায় ঘরে বসে ক্যাশ অন ডেলিভারির সুবিধা।",
    },
    {
      title: "দেখে নেওয়ার সুযোগ",
      desc: "ডেলিভারি ম্যানের উপস্থিতিতে পার্সেল চেক করে নিশ্চিন্তে রিসিভ করার পূর্ণ নিশ্চয়তা।",
    },
    {
      title: "১০০% প্রিমিয়াম ফেব্রিক",
      desc: "পিওর কটন, মোডাল সিল্ক, শিফন ও লাক্সারি সিল্ক-কটনে নিখুঁত এম্ব্রয়ডারি ও কালার গ্যারান্টি।",
    },
    {
      title: "দ্রুততম কাস্টমার সাপোর্ট",
      desc: "হটলাইন ও হোয়াটসঅ্যাপে (01779-650265) সার্বক্ষণিক আন্তরিক সেবা ও দ্রুত রেসপন্স।",
    },
  ],
};

export type DemoProduct = (typeof ALL_PRODUCTS)[number];

export function getProductsByCategory(categorySlug: string): DemoProduct[] {
  if (!categorySlug || categorySlug === "new-arrivals" || categorySlug === "featured" || categorySlug === "sale") {
    return ALL_PRODUCTS;
  }
  const cat = CATEGORIES.find((c) => c.slug === categorySlug);
  if (!cat) {
    return ALL_PRODUCTS;
  }
  const prefix: string = (cat.name ? cat.name.toLowerCase().split(" ")[0] : "") || "";
  const filtered = ALL_PRODUCTS.filter(
    (p) => p.category === cat.name || (prefix !== "" && typeof p.category === "string" && p.category.toLowerCase().includes(prefix))
  );
  return filtered.length > 0 ? filtered : ALL_PRODUCTS;
}

export function getProductBySlug(slug: string): DemoProduct | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}


