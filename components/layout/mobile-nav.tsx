"use client";

/**
 * MIOR — Mobile Navigation Overlay
 * Full-screen visual experience with smooth animations, large touch targets,
 * expandable accordions, and WhatsApp integration.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, User, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useCartStore } from "@/store/cart-store";
import { BUSINESS } from "@/lib/constants";

interface MobileNavProps {
  links: { href: string; label: string }[];
}

export function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  // Read cart items count dynamically from Zustand store
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  // Prevent background body scroll when the overlay is active
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleAccordion = (label: string) => {
    setActiveAccordion(activeAccordion === label ? null : label);
  };

  const categoriesWithSubs: Record<string, string[]> = {
    "Exclusive 3-Piece": [
      "Shop All 3-Piece Sets",
      "Maroon Floral Block Suit",
      "Black Kalamkari Handwork",
      "Neelam Royal Blue Floral",
    ],
    "Ganga Festive": [
      "Shop All Ganga Suits",
      "Crimson Red Silk-Cotton",
      "Teal Green Embroidered",
      "Magenta Pink Leheriya",
    ],
    "Rangriti Modal": [
      "Shop All Rangriti Modal",
      "Olive Ochre Swarovski Suit",
      "Midnight Navy Blue Modal",
    ],
    "Shibori Tie-Dye": [
      "Shop All Shibori Tie-Dye",
      "Sun Yellow & Cyan Mirror Suit",
    ],
  };

  return (
    <>
      {/* Minimal line trigger button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden flex items-center justify-center size-10 text-gray-700 hover:bg-pink-50 rounded-full transition-all duration-200"
        aria-label="Open navigation menu"
      >
        <Menu className="h-6 w-6" strokeWidth={1.75} />
      </button>

      {/* Premium Full-Screen Navigation Panel Overlay */}
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed top-0 left-0 w-screen h-[100dvh] bg-[#FCF9FA] z-[9999] flex flex-col overflow-y-auto animate-slide-up">
            {/* Header bar within overlay */}
            <div className="flex h-16 items-center justify-between px-6 border-b border-pink-100 bg-[#FFF5F8]">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                <Image
                  src="/mior-assets/logo.jpg"
                  alt="Art Collection"
                  width={38}
                  height={38}
                  className="h-9 w-9 object-cover rounded-full ring-2 ring-[#E11D74]/50 shadow-xs"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-base font-bold tracking-wider text-[#BE185D] uppercase leading-none">
                    ART COLLECTION
                  </span>
                  <span className="text-[8.5px] font-semibold tracking-[0.2em] text-[#7C3AED] uppercase">
                    WOMEN'S FASHION
                  </span>
                </div>
              </Link>

              <button
                onClick={() => setOpen(false)}
                className="flex items-center justify-center size-10 text-gray-700 hover:bg-pink-100/50 rounded-full transition-all duration-200"
                aria-label="Close navigation menu"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* WhatsApp Fast Banner in mobile menu */}
            <div className="bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white px-6 py-3 flex items-center justify-between shadow-xs">
              <span className="text-xs font-medium tracking-wide">সারা দেশে ক্যাশ অন ডেলিভারি (COD)</span>
              <a
                href={BUSINESS.WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-yellow-300 uppercase hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Touch-Optimized Accordion Navigation Links */}
            <nav className="flex-1 px-6 py-4" aria-label="Mobile navigation">
              <div className="flex flex-col">
                {links.map((link) => {
                  const hasSubCategories = link.label in categoriesWithSubs;
                  const isAccordionActive = activeAccordion === link.label;

                  return (
                    <div key={link.href} className="border-b border-[#4A0E17]/10">
                      {hasSubCategories ? (
                        <div>
                          <button
                            onClick={() => toggleAccordion(link.label)}
                            className="w-full min-h-[56px] py-4 flex justify-between items-center text-[15px] font-semibold tracking-wide text-[#1A0808] hover:text-[#4A0E17] transition-colors"
                            aria-expanded={isAccordionActive}
                          >
                            {link.label}
                            {isAccordionActive ? (
                              <ChevronUp
                                className="h-4 w-4 text-[#B8924A]"
                                strokeWidth={1.5}
                              />
                            ) : (
                              <ChevronDown
                                className="h-4 w-4 text-neutral-400"
                                strokeWidth={1.5}
                              />
                            )}
                          </button>

                          {/* Expandable Category Sub-menus */}
                          {isAccordionActive && (
                            <div className="pl-4 pb-5 flex flex-col gap-4 animate-slide-down">
                              {(categoriesWithSubs[link.label] ?? []).map((subLabel) => {
                                const isShopAll = subLabel.toLowerCase().startsWith("shop all");
                                const urlParam = isShopAll
                                  ? ""
                                  : `?filter=${subLabel.toLowerCase().replace(/\s+/g, "-")}`;
                                return (
                                  <Link
                                    key={subLabel}
                                    href={`${link.href}${urlParam}`}
                                    onClick={() => setOpen(false)}
                                    className="text-[14px] text-neutral-600 hover:text-[#4A0E17] transition-colors font-medium py-1"
                                  >
                                    {subLabel}
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="w-full min-h-[56px] py-4 flex items-center text-[15px] font-semibold tracking-wide text-[#1A0808] hover:text-[#4A0E17] transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Extra brand & utility links */}
              <div className="flex flex-col gap-4 mt-8 pr-2">
                <Link
                  href="/track-order"
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-[#BE185D] transition-colors"
                >
                  অর্ডার ট্র্যাক করুন (Track Order)
                </Link>
                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-[#BE185D] transition-colors"
                >
                  আমাদের সম্পর্কে (About Art Collection)
                </Link>
                <Link
                  href="/refund-policy"
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-[#BE185D] transition-colors"
                >
                  রিটার্ন পলিসি (Return Policy)
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 hover:text-[#BE185D] transition-colors"
                >
                  যোগাযোগ ও ঠিকানা (Contact & Location)
                </Link>
              </div>
            </nav>

            {/* Premium action cards in footer */}
            <div className="px-6 py-6 border-t border-pink-100 bg-[#FFF5F8] grid grid-cols-2 gap-4 mt-auto">
              <Link
                href="/account"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 h-12 bg-white border border-pink-200 text-sm font-medium text-gray-800 hover:border-[#BE185D] rounded-lg transition-colors shadow-2xs"
              >
                <User className="h-4 w-4 text-gray-500" strokeWidth={1.5} />
                My Account
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 h-12 bg-gradient-to-r from-[#BE185D] to-[#7C3AED] text-white text-sm font-semibold hover:opacity-90 rounded-lg transition-colors shadow-xs"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                Bag ({cartCount})
              </Link>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
