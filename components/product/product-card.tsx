"use client";

/**
 * Art Collection — Product Card
 * Women's Fashion, Boutique 3-Piece & Ganga Silk-Cotton Suits
 */

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, Heart, Sparkles } from "lucide-react";
import { useQuickViewStore } from "@/store/quick-view-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { CURRENCY } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number | null;
  image: string;
  category?: string;
  isNew?: boolean;
  isSoldOut?: boolean;
  images?: string[];
  secondaryImage?: string;
  isBestseller?: boolean;
  stock?: number;
}

function getSecondaryImage(
  image: string,
  images?: string[],
  explicitSecondary?: string
): string {
  if (explicitSecondary && explicitSecondary !== image) return explicitSecondary;
  if (images && Array.isArray(images) && images.length > 1) {
    const second = images.find(
      (img) => img && img !== image && img !== "null" && img !== "undefined"
    );
    if (second) return second;
  }
  if (!image) return "";

  if (image.includes("786756270")) return "/mior-assets/786828192_1093768629686624_8400381698088689369_n.jpg";
  if (image.includes("788487739")) return "/mior-assets/786829703_2587695715019631_2187737892078448007_n.jpg";
  if (image.includes("743910108")) return "/mior-assets/785605734_1094616886268465_7708199620250584940_n.jpg";

  return image;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  compareAtPrice,
  image,
  category,
  isNew,
  isSoldOut,
  images,
  secondaryImage: explicitSecondary,
  isBestseller,
  stock,
}: ProductCardProps) {
  const hasDiscount = compareAtPrice && compareAtPrice > price;
  const discountPercent = hasDiscount
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : 0;

  const secondaryImage = getSecondaryImage(image, images, explicitSecondary);
  const hasSecondaryImage = secondaryImage !== image && Boolean(secondaryImage);

  const openQuickView = useQuickViewStore((state) => state.openQuickView);
  const wishlistItems = useWishlistStore((state) => state.items);
  const toggleWishlistItem = useWishlistStore((state) => state.toggleItem);
  const isWishlisted = wishlistItems.some((i) => i.id === id);

  const [primaryLoaded, setPrimaryLoaded] = useState(false);
  const [secondaryLoaded, setSecondaryLoaded] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);

  const canShowSecondary = hasSecondaryImage && secondaryLoaded && !secondaryError;
  const isLowStock = !isSoldOut && typeof stock === "number" && stock > 0 && stock <= 5;

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView({
      id,
      name,
      slug,
      price,
      compareAtPrice,
      image,
      category,
      isNew,
      isSoldOut,
    });
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlistItem({
      id,
      name,
      slug,
      price,
      image,
    });
  };

  return (
    <Link
      href={`/products/${slug}`}
      className="group block"
      aria-label={`View ${name} - ${CURRENCY.SYMBOL}${price}`}
    >
      {/* Image Container — 3:4 ratio, boutique aesthetic */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#FFF5F8] mb-3 md:mb-4 rounded-2xl border border-pink-100 shadow-xs group-hover:shadow-md transition-all duration-300">
        {/* Primary Image */}
        <Image
          src={image || "/mior-assets/banner.jpg"}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          quality={95}
          unoptimized
          className={`object-cover transition-all duration-500 ${
            canShowSecondary
              ? "group-hover:opacity-0 scale-100 group-hover:scale-105"
              : "group-hover:scale-105"
          }`}
          onLoad={() => setPrimaryLoaded(true)}
          onError={() => setPrimaryLoaded(true)}
        />

        {/* Secondary Image Swap on Hover */}
        {hasSecondaryImage && !secondaryError && (
          <Image
            src={secondaryImage}
            alt={`${name} detail view`}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            quality={95}
            unoptimized
            className={`object-cover absolute inset-0 transition-all duration-500 scale-103 group-hover:scale-100 ${
              canShowSecondary ? "opacity-0 group-hover:opacity-100" : "opacity-0"
            }`}
            onLoad={() => setSecondaryLoaded(true)}
            onError={() => setSecondaryError(true)}
          />
        )}

        {/* Badges — top-left */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#BE185D] text-white text-[9px] font-bold uppercase tracking-wider rounded-full shadow-xs">
            <Sparkles className="h-2.5 w-2.5 text-pink-200" />
            <span>3-Piece</span>
          </span>

          {isBestseller && (
            <span className="inline-flex items-center px-2.5 py-0.5 bg-[#7C3AED] text-white text-[9px] font-bold uppercase tracking-wider rounded-full shadow-xs">
              ★ Popular
            </span>
          )}
          {isNew && !isBestseller && (
            <span className="inline-flex items-center px-2.5 py-0.5 bg-black/80 text-pink-200 text-[9px] font-bold uppercase tracking-wider rounded-full shadow-xs">
              New In
            </span>
          )}
          {hasDiscount && (
            <span className="inline-flex items-center px-2 py-0.5 bg-[#E11D74] text-white text-[9px] font-bold tracking-wide rounded-full shadow-xs">
              -{discountPercent}%
            </span>
          )}
          {isLowStock && (
            <span className="inline-flex items-center px-2 py-0.5 bg-amber-600 text-white text-[9px] font-bold tracking-wide rounded-full shadow-xs animate-pulse">
              Limited
            </span>
          )}
        </div>

        {/* Wishlist Button — top right */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2.5 right-2.5 z-20 flex items-center justify-center h-8 w-8 rounded-full border transition-all duration-300 cursor-pointer backdrop-blur-md transform md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 ${
            isWishlisted
              ? "bg-white border-pink-500 text-[#BE185D] opacity-100 md:translate-y-0"
              : "bg-white/90 border-pink-200 text-gray-600 hover:text-[#BE185D] hover:border-pink-400 shadow-xs"
          }`}
          title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className="h-3.5 w-3.5" fill={isWishlisted ? "currentColor" : "none"} strokeWidth={2} />
        </button>

        {/* Sold Out Overlay */}
        {isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-xs z-10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-white border border-white/40 px-3 py-1 bg-black/40 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick View Hover Button (Eye Icon) */}
        {!isSoldOut && (
          <button
            onClick={handleQuickViewClick}
            className="absolute bottom-2.5 right-2.5 z-20 flex items-center justify-center h-9 w-9 rounded-full bg-white/95 text-[#BE185D] border border-pink-200 hover:bg-[#BE185D] hover:text-white hover:border-[#BE185D] shadow-md transition-all duration-300 cursor-pointer backdrop-blur-xs transform md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus:translate-y-0 md:focus:opacity-100"
            title="Quick View"
          >
            <Eye className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        {category && (
          <p className="text-[10px] uppercase tracking-wider text-[#BE185D] font-bold">
            {category}
          </p>
        )}

        {/* Product name */}
        <h3 className="text-[13px] md:text-[14px] font-bold leading-snug text-gray-900 line-clamp-2 transition-colors duration-300 group-hover:text-[#BE185D] font-serif">
          {name}
        </h3>

        {/* Price display */}
        <div className="flex items-center gap-2 pt-0.5">
          <span className="text-sm md:text-[15px] font-extrabold text-gray-900">
            {formatPrice(price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through font-medium">
              {formatPrice(compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

