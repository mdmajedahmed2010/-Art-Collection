"use client";

/**
 * Sew In Style by Farzana — Collections Showcase
 * Sew In Style by Farzana | Authentic Pakistani Luxury Suits & Designer Collections
 */

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

/* ──────────────── Types ──────────────── */

export interface CollectionShowcaseItem {
  title: string;
  image: string;
  href: string;
  tag: string;
}

interface CollectionsShowcaseProps {
  collections: CollectionShowcaseItem[];
}

/* ──────────────── Animation Variants ──────────────── */

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const headingVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ──────────────── Component ──────────────── */

export function CollectionsShowcase({ collections }: CollectionsShowcaseProps) {
  if (collections.length === 0) return null;

  return (
    <section className="py-16 md:py-24 bg-white border-b border-pink-100">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px 0px" }}
        variants={containerVariants}
        className="container mx-auto px-4 md:px-12 lg:px-16 max-w-7xl"
      >
        <motion.div
          variants={headingVariants}
          className="text-center max-w-lg mx-auto mb-10 md:mb-16"
        >
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold mb-2">
            🌸 এক্সক্লুসিভ কালেকশনসমূহ • ALL COLLECTIONS
          </p>
          <h2 className="text-2xl md:text-[36px] font-extrabold tracking-tight text-gray-900 font-serif">
            Art Collection Catalog
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="h-[3px] bg-gradient-to-r from-[#BE185D] to-[#7C3AED] mx-auto mt-4 rounded-full"
          />
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {collections.slice(0, 6).map((collection) => (
            <motion.div key={collection.title} variants={cardVariants}>
              <Link
                href={collection.href}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] shadow-md hover:shadow-xl bg-neutral-900 block border border-pink-200 transition-all duration-500 hover:-translate-y-1"
              >
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-108 group-active:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-20">
                  <span className="inline-block px-3 py-0.5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-pink-200 text-[10px] uppercase tracking-wider font-semibold mb-2">
                    {collection.tag}
                  </span>
                  <h3 className="text-white text-base md:text-xl font-bold tracking-tight font-serif">
                    {collection.title}
                  </h3>
                  <div className="mt-2.5 flex items-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-active:opacity-100 group-active:translate-y-0 transition-all duration-300">
                    <span className="text-[11px] text-pink-300 uppercase tracking-wider font-bold font-sans">
                      কালেকশন দেখুন (Explore)
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-pink-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Haute-Couture Explore All Collections Button */}
        <div className="mt-12 md:mt-16 text-center">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white text-xs uppercase tracking-[0.16em] font-bold rounded-full hover:from-[#9D174D] hover:to-[#6D28D9] transition-all duration-300 shadow-md hover:shadow-pink-500/25 active:scale-[0.98]"
          >
            সবগুলো কালেকশন দেখুন (All Products) →
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
