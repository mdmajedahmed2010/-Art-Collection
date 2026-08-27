/**
 * Art Collection — All Categories Page
 * Route: /categories
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { prisma } from "@/lib/db";
import { CATEGORIES } from "@/lib/demo-data";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Categories — Art Collection | Women's Fashion & Boutique Suits",
  description:
    "Browse all Art Collection boutique fashion categories — Exclusive 3-Piece Sets, Ganga Festive Silk-Cotton, Rangriti Modal Handwork, Shibori & Tie-Dye, Handblock & Floral Cotton.",
};

type CategoryItem = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  _count?: {
    products: number;
  };
};

export default async function CategoriesPage() {
  let categories: CategoryItem[] = [];
  try {
    categories = await prisma.category.findMany({
      where: { isActive: true },
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { sortOrder: "asc" },
    });
  } catch (err) {
    console.error("[CATEGORIES] Database error:", err);
  }

  // Fallback to demo data if DB is empty or fails
  if (categories.length === 0) {
    categories = CATEGORIES.map((cat, i) => ({
      id: `demo-cat-${i}`,
      name: cat.name,
      slug: cat.slug,
      image: cat.image,
      _count: { products: cat.productCount },
    }));
  }

  return (
    <div className="min-h-screen bg-[#FCF9FA]">
      <div className="container mx-auto px-4 py-8 md:py-12 max-w-7xl">
        <Breadcrumb items={[{ label: "All Categories" }]} />

        <div className="mt-6 mb-10 text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 bg-pink-100 text-[#BE185D] text-[10px] font-bold uppercase tracking-widest rounded-full">
            🌸 ART COLLECTION CATEGORIES 🌸
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 font-serif">
            All Categories
          </h1>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-sans">
            এক্সক্লুসিভ থ্রি-পিস, গঙ্গা সিল্ক-কটন, রংরীতি মোডাল ও আরামদায়ক সুতি ড্রেসের প্রিমিয়াম কালেকশন।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/collections/${category.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-pink-200 bg-white shadow-xs hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#FFF5F8]">
                {category.image ? (
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-pink-50 text-[#BE185D] font-serif">
                    {category.name}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] uppercase tracking-widest text-pink-300 font-bold font-sans">
                    {category._count?.products ?? 0} Designs
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold font-serif leading-snug mt-0.5">
                    {category.name}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white font-bold uppercase tracking-wider mt-2 group-hover:text-pink-300 transition-colors">
                    Explore Collection →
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

