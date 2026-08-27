"use client";

/**
 * Art Collection — Product Info Component
 * Elephant Road, Dhaka | Women's Fashion, Ganga Silk-Cotton & Rangriti Boutique Suits
 * WhatsApp Direct Ordering, Cash on Delivery Nationwide & Doorstep Checking
 */

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, ShoppingBag, Truck, ChevronDown, ShieldCheck, Star, Sparkles, MessageCircle, MapPin, Eye } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { BUSINESS } from "@/lib/constants";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { SizeGuideModal } from "./size-guide-modal";
import { getColorStyle, normalizeColorName } from "@/lib/color-utils";

interface Variant {
  id: string;
  size: string;
  color: string;
  price: number;
  stock: number;
  sku: string;
}

interface ProductInfoProps {
  product: {
    id: string;
    name: string;
    slug: string;
    description: string;
    basePrice: number;
    compareAtPrice?: number | null;
    variants: Variant[];
    specifications?: { label: string; value: string }[] | null;
    deliveryInfo: string;
    images: string[];
  };
}

export function ProductInfo({
  product,
  settings = {},
}: ProductInfoProps & { settings?: Record<string, unknown> }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  // Fallback variant if no variants exist in database
  const fallbackVariant = useMemo(
    () => ({
      id: `default-${product.id}`,
      sku: `${product.slug || product.id}-default`,
      size: "Unstitched 3-Piece",
      color: "As Pictured",
      price: product.basePrice,
      compareAtPrice: product.compareAtPrice,
      stock: 100,
      images: product.images,
    }),
    [product]
  );

  const effectiveVariants = useMemo(() => {
    return product.variants && product.variants.length > 0
      ? product.variants
      : [fallbackVariant];
  }, [product.variants, fallbackVariant]);

  // Normalize and deduplicate sizes
  const availableSizes = useMemo(() => {
    const unique = new Set<string>();
    effectiveVariants.forEach((v) => {
      const sizeStr = v.size ? v.size.trim() : "";
      unique.add(sizeStr || "Unstitched 3-Piece");
    });
    return Array.from(unique);
  }, [effectiveVariants]);

  // Normalize and deduplicate colors
  const availableColors = useMemo(() => {
    const unique = new Set<string>();
    effectiveVariants.forEach((v) => {
      if (v.color && v.color.trim() !== "" && v.color !== "As Pictured" && v.color !== "As Shown") {
        unique.add(v.color.trim());
      }
    });
    return Array.from(unique);
  }, [effectiveVariants]);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  const wishlistItems = useWishlistStore((state) => state.items);
  const isWishlisted = wishlistItems.some((i) => i.id === product.id);
  const toggleWishlistItem = useWishlistStore((state) => state.toggleItem);

  const [openSection, setOpenSection] = useState<string | null>("description");

  // Auto-select first available size and color on load
  useEffect(() => {
    if (!selectedSize && availableSizes.length > 0) {
      const firstInStock = availableSizes.find((s) => {
        return effectiveVariants.some(
          (v) => (v.size?.trim() || "Unstitched 3-Piece") === s && v.stock > 0
        );
      });
      setSelectedSize(firstInStock || availableSizes[0] || "Unstitched 3-Piece");
    }
    if (!selectedColor && availableColors.length > 0) {
      const firstColorInStock = availableColors.find((c) => {
        return effectiveVariants.some((v) => v.color?.trim() === c && v.stock > 0);
      });
      setSelectedColor(firstColorInStock || availableColors[0] || null);
    }
  }, [effectiveVariants, availableSizes, availableColors, selectedSize, selectedColor]);

  // Find selected variant
  const selectedVariant = useMemo(() => {
    let match = effectiveVariants;
    if (availableSizes.length > 0 && selectedSize) {
      match = match.filter((v) => (v.size?.trim() || "Unstitched 3-Piece") === selectedSize);
    }
    if (availableColors.length > 0 && selectedColor) {
      match = match.filter((v) => v.color?.trim() === selectedColor);
    }
    const inStockMatch = match.find((v) => v.stock > 0);
    return inStockMatch ?? match[0] ?? effectiveVariants[0];
  }, [effectiveVariants, selectedSize, selectedColor, availableSizes, availableColors]);

  const currentPrice = selectedVariant?.price ?? product.basePrice;
  const isInStock = selectedVariant ? selectedVariant.stock > 0 : true;
  const maxQuantity = selectedVariant?.stock ?? 10;

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > currentPrice;
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice! - currentPrice) / product.compareAtPrice!) * 100)
    : 0;

  const isColorInStock = (color: string) => {
    const normColor = normalizeColorName(color);
    return product.variants.some((v) => {
      const matchColor = normalizeColorName(v.color) === normColor;
      const matchSize = !selectedSize || (v.size?.trim() || "Unstitched 3-Piece") === selectedSize;
      return matchColor && matchSize && v.stock > 0;
    });
  };

  const isSizeInStock = (size: string) => {
    return product.variants.some((v) => {
      const matchSize = (v.size?.trim() || "Unstitched 3-Piece") === size;
      const matchColor = !selectedColor || v.color?.trim() === selectedColor;
      return matchColor && matchSize && v.stock > 0;
    });
  };

  const handleAddToCart = () => {
    if (availableSizes.length > 0 && !selectedSize) {
      toast.error("Please select an option / size");
      return;
    }
    if (!selectedVariant) {
      toast.error("Selected product is unavailable");
      return;
    }

    const sizeToUse = selectedVariant.size?.trim() || "Unstitched 3-Piece";
    const colorToUse = selectedVariant.color?.trim() || "As Pictured";

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantSku: selectedVariant.sku,
      size: sizeToUse,
      color: colorToUse,
      price: selectedVariant.price,
      quantity,
      image: product.images[0] ?? "/mior-assets/banner.jpg",
      maxStock: selectedVariant.stock,
    });

    toast.success("ব্যাগ-এ যোগ করা হয়েছে (Added to bag)", {
      description: `${product.name} — ${sizeToUse} × ${quantity}`,
    });

    openCart();
  };

  const handleBuyNow = () => {
    if (availableSizes.length > 0 && !selectedSize) {
      toast.error("Please select an option / size");
      return;
    }
    if (!selectedVariant) {
      toast.error("Selected product is unavailable");
      return;
    }

    const sizeToUse = selectedVariant.size?.trim() || "Unstitched 3-Piece";
    const colorToUse = selectedVariant.color?.trim() || "As Pictured";

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      productSlug: product.slug,
      variantSku: selectedVariant.sku,
      size: sizeToUse,
      color: colorToUse,
      price: selectedVariant.price,
      quantity,
      image: product.images[0] ?? "/mior-assets/banner.jpg",
      maxStock: selectedVariant.stock,
    });

    router.push("/checkout");
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `হ্যালো Art Collection! আমি এই ড্রেসটি অর্ডার করতে চাই:\n\n` +
      `👗 নাম: ${product.name}\n` +
      `💰 মূল্য: ${formatPrice(currentPrice)}\n` +
      `🔗 লিংক: ${typeof window !== "undefined" ? window.location.href : ""}\n\n` +
      `আমার ডেলিভারি তথ্য:\nনাম:\nফোন:\nঠিকানা:`
    );
    window.open(`https://wa.me/8801779650265?text=${message}`, "_blank");
  };

  const handleToggleWishlist = () => {
    toggleWishlistItem({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.basePrice,
      image: product.images[0] ?? "/mior-assets/banner.jpg",
    });
  };

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="space-y-6">
      {/* Brand & Showroom Badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-100 border border-pink-200 text-[#BE185D] text-[10px] font-bold uppercase tracking-wider rounded-full shadow-xs">
          <Sparkles className="h-3 w-3 text-[#BE185D]" />
          <span>Art Collection Exclusive</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] text-gray-600 font-medium">
          <MapPin className="h-3.5 w-3.5 text-[#BE185D]" />
          <span>Elephant Road, Dhaka</span>
        </span>
      </div>

      {/* Product Name */}
      <div>
        <h1 className="text-2xl md:text-3xl lg:text-[32px] font-extrabold leading-tight tracking-tight font-serif text-gray-900">
          {product.name}
        </h1>
      </div>

      {/* Price Display */}
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-extrabold text-[#BE185D]">
          {formatPrice(currentPrice)}
        </span>
        {hasDiscount && (
          <>
            <span className="text-base text-gray-400 line-through font-medium">
              {formatPrice(product.compareAtPrice!)}
            </span>
            <span className="text-xs font-bold text-pink-700 bg-pink-100 px-2.5 py-0.5 rounded-full border border-pink-200">
              {discountPercent}% OFF
            </span>
          </>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-pink-100" />

      {/* Color Selector if available */}
      {availableColors.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-baseline gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-900">
                Color Variation
              </p>
              {selectedColor ? (
                <span className="text-xs text-[#BE185D] font-semibold">({selectedColor})</span>
              ) : (
                <span className="text-xs text-gray-500 font-medium italic">(Select color)</span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            {availableColors.map((color) => {
              const inStock = isColorInStock(color);
              const isSelected = selectedColor === color;
              const style = getColorStyle(color);

              return (
                <button
                  key={color}
                  onClick={() => setSelectedColor(isSelected ? null : color)}
                  disabled={!inStock}
                  className={`group relative w-9 h-9 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? "ring-2 ring-[#BE185D] ring-offset-2 scale-110 shadow-md border border-black/20"
                      : inStock
                        ? "hover:scale-105 hover:ring-1 hover:ring-pink-400 border border-black/15 shadow-xs"
                        : "opacity-30 cursor-not-allowed border border-black/10"
                  }`}
                  title={color}
                  aria-label={color}
                  aria-pressed={isSelected}
                >
                  <span className="w-full h-full rounded-full shadow-inner block" style={style} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Size / Set Option Selector */}
      {availableSizes.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3.5">
            <div className="flex items-baseline gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-900">
                Select Option / Type
              </p>
              {selectedSize && (
                <span className="text-xs text-[#BE185D] font-medium">({selectedSize})</span>
              )}
            </div>
            <SizeGuideModal />
          </div>

          <div className="flex flex-wrap gap-2.5">
            {availableSizes.map((size) => {
              const inStock = isSizeInStock(size);
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={() => setSelectedSize(isSelected ? null : size)}
                  disabled={!inStock}
                  className={`h-11 min-w-[48px] px-4 text-xs font-semibold uppercase tracking-wider border rounded-xl transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#BE185D] text-white border-[#BE185D] shadow-md"
                      : inStock
                        ? "border-pink-200 text-gray-800 hover:border-[#BE185D] hover:bg-pink-50"
                        : "border-gray-200 text-gray-300 line-through cursor-not-allowed"
                  }`}
                  aria-pressed={isSelected}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity & Actions Grid */}
      <div className="space-y-4">
        {/* Quantity */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-900">
            Quantity:
          </span>
          <div className="flex items-center border border-pink-200 rounded-full overflow-hidden">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              className="flex items-center justify-center h-10 w-10 text-gray-600 hover:text-[#BE185D] hover:bg-pink-50 disabled:opacity-30 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="flex items-center justify-center h-10 w-10 text-xs font-bold border-x border-pink-200 bg-white text-gray-900">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
              disabled={quantity >= maxQuantity}
              className="flex items-center justify-center h-10 w-10 text-gray-600 hover:text-[#BE185D] hover:bg-pink-50 disabled:opacity-30 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Primary Buttons: Add to Bag, Buy Now, Wishlist */}
        <div className="flex gap-3">
          <button
            onClick={handleAddToCart}
            disabled={!isInStock}
            className={`flex-1 flex items-center justify-center gap-2 min-h-[52px] px-4 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 rounded-full cursor-pointer active:scale-[0.98] ${
              !isInStock
                ? "bg-gray-200 border border-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-white text-[#BE185D] border-2 border-[#BE185D] hover:bg-pink-50 shadow-sm hover:shadow-md"
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-[#BE185D] shrink-0" />
            <span>{!isInStock ? "OUT OF STOCK" : "ADD TO BAG"}</span>
          </button>

          <button
            onClick={handleBuyNow}
            disabled={!isInStock}
            className={`flex-1 flex items-center justify-center gap-2 min-h-[52px] px-4 text-xs font-bold uppercase tracking-[0.16em] transition-all duration-300 rounded-full cursor-pointer active:scale-[0.98] ${
              !isInStock
                ? "bg-gray-200 border border-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-[#BE185D] to-[#7C3AED] hover:from-[#9D174D] hover:to-[#6D28D9] text-white shadow-md hover:shadow-pink-500/25"
            }`}
          >
            <span>{!isInStock ? "OUT OF STOCK" : "🌸 এখনই অর্ডার করুন (Buy Now)"}</span>
          </button>

          {/* Wishlist */}
          <button
            onClick={handleToggleWishlist}
            className={`flex items-center justify-center min-h-[52px] w-[52px] border transition-all duration-300 shrink-0 rounded-full cursor-pointer ${
              isWishlisted
                ? "border-pink-600 text-[#BE185D] bg-pink-50 shadow-sm"
                : "border-pink-200 text-gray-500 hover:text-[#BE185D] hover:border-[#BE185D] hover:bg-pink-50"
            }`}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className="h-4 w-4" fill={isWishlisted ? "currentColor" : "none"} />
          </button>
        </div>

        {/* WhatsApp Direct Fast Order CTA */}
        <button
          onClick={handleWhatsAppOrder}
          type="button"
          className="w-full flex items-center justify-center gap-2.5 h-12 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-[0.14em] rounded-full transition-all shadow-md active:scale-[0.99] cursor-pointer"
        >
          <MessageCircle className="h-4.5 w-4.5" />
          <span>WhatsApp-এ সরাসরি অর্ডার করুন (01779-650265)</span>
        </button>
      </div>

      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2 py-5 border-y border-pink-100">
        <div className="flex flex-col items-center justify-center text-center gap-1.5 p-3 bg-[#FFF5F8] rounded-xl">
          <Truck className="h-5 w-5 text-[#BE185D]" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700 leading-tight">
            COD<br />Nationwide
          </span>
        </div>
        <div className="flex flex-col items-center justify-center text-center gap-1.5 p-3 bg-[#FFF5F8] rounded-xl">
          <Eye className="h-5 w-5 text-[#10B981]" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700 leading-tight">
            Doorstep<br />Checking
          </span>
        </div>
        <div className="flex flex-col items-center justify-center text-center gap-1.5 p-3 bg-[#FFF5F8] rounded-xl">
          <Star className="h-5 w-5 text-[#7C3AED]" strokeWidth={1.5} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-700 leading-tight">
            100% Original<br />Boutique Suits
          </span>
        </div>
      </div>

      {/* Accordion Sections */}
      <div className="divide-y divide-pink-100 pt-2">
        {/* Description */}
        <AccordionItem
          title="Product Details & Fabric Specifications"
          isOpen={openSection === "description"}
          onToggle={() => toggleSection("description")}
        >
          <p className="text-xs md:text-sm text-gray-700 leading-relaxed font-sans whitespace-pre-line">
            {product.description}
          </p>
        </AccordionItem>

        {/* Delivery & Ordering Policy */}
        <AccordionItem
          title="Delivery & Return Policy"
          isOpen={openSection === "shipping"}
          onToggle={() => toggleSection("shipping")}
        >
          <div className="space-y-2 text-xs md:text-sm text-gray-700 leading-relaxed font-sans">
            <p>• <strong>ডেলিভারি চার্জ:</strong> ঢাকার ভিতরে ৳৮০ (২৪–৪৮ ঘণ্টার মধ্যে) | ঢাকার বাইরে ৳১৫০ (২–৪ দিনের মধ্যে)।</p>
            <p>• <strong>ক্যাশ অন ডেলিভারি (COD):</strong> সারা বাংলাদেশে পার্সেল হাতে পেয়ে সম্পূর্ণ টাকা পরিশোধ করার সুবিধা।</p>
            <p>• <strong>ডোরস্টেপ চেকিং:</strong> ডেলিভারি ম্যানের সামনে প্যাকেট খুলে চেক করে বুঝে নিতে পারবেন।</p>
            <p>• <strong>শোরুম ঠিকানা:</strong> গ্রিন স্মরণিকা গলি ৩৬২, ফ্লোর ৫, এলিফ্যান্ট রোড, ঢাকা-১২১৬। হটলাইন: {BUSINESS.PHONE}</p>
          </div>
        </AccordionItem>
      </div>
    </div>
  );
}

/* Accordion Item Component */
function AccordionItem({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full py-4 text-xs md:text-sm font-bold text-gray-900 hover:text-[#BE185D] transition-colors uppercase tracking-wider"
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDown
          className={`h-4 w-4 text-[#BE185D] transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && <div className="pb-4 animate-[fadeIn_0.2s_ease-out]">{children}</div>}
    </div>
  );
}

