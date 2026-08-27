/**
 * Art Collection — Application Constants & Configuration
 * Elephant Road, Dhaka, Bangladesh — Premium Women's Fashion, Exclusive 3-Piece & Boutique Collections
 * Official Page: https://www.facebook.com/profile.php?id=100071604917284
 * Instagram: https://www.instagram.com/artcollection.official
 * Taglines: STYLE THAT SPEAKS WHO YOU ARE | FASHION THAT MAKES YOU SHINE
 * Slogan BN: মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸
 */

// Delivery Charges (BDT)
export const DELIVERY_CHARGE = {
  DHAKA_INSIDE: 80,
  OUTSIDE_DHAKA: 150,
} as const;

// Advance Payment Requirement (if applicable for custom orders)
export const ADVANCE_PAYMENT_AMOUNT = 200;

// Order Number Prefix
export const ORDER_PREFIX = "AC";

// Product Status
export const PRODUCT_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  OUT_OF_STOCK: "OUT_OF_STOCK",
  ARCHIVED: "ARCHIVED",
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
  REFUNDED: "REFUNDED",
} as const;

// Payment Methods
export const PAYMENT_METHOD = {
  COD: "COD",
  BKASH: "BKASH",
  NAGAD: "NAGAD",
  ROCKET: "ROCKET",
  SSLCOMMERZ: "SSLCOMMERZ",
} as const;

// Rate Limiting
export const RATE_LIMITS = {
  LOGIN: { requests: 5, window: "15m" },
  REGISTER: { requests: 3, window: "1h" },
  PASSWORD_RESET: { requests: 3, window: "1h" },
  CHECKOUT: { requests: 10, window: "1m" },
  API: { requests: 100, window: "1m" },
  ADMIN: { requests: 50, window: "1m" },
} as const;

// Image Upload Limits
export const UPLOAD_LIMITS = {
  MAX_SIZE_MB: 10,
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  ALLOWED_EXTENSIONS: [".jpg", ".jpeg", ".png", ".webp", ".gif"],
  MAX_DIMENSION: 4000,
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 48,
} as const;

// Session & Auth
export const AUTH = {
  ACCESS_TOKEN_EXPIRY: 15 * 60,
  REFRESH_TOKEN_EXPIRY: 7 * 24 * 60 * 60,
  ADMIN_SESSION_TIMEOUT: 30 * 60,
  BCRYPT_SALT_ROUNDS: 12,
  PASSWORD_RESET_EXPIRY: 60 * 60,
} as const;

// Business Info — Art Collection (Women's Fashion)
export const BUSINESS = {
  NAME: "Art Collection",
  NAME_BN: "আর্ট কালেকশন",
  SUBTITLE: "Women's Fashion",
  SUBTITLE_BN: "উইমেন্স ফ্যাশন",
  TAGLINE: "STYLE THAT SPEAKS WHO YOU ARE",
  TAGLINE_SECONDARY: "FASHION THAT MAKES YOU SHINE",
  SLOGAN_BN: "মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸",
  PHONE: "01779-650265",
  PHONE_FULL: "+880 1779-650265",
  WHATSAPP: "+880 1779-650265",
  WHATSAPP_NUMBER: "8801779650265",
  WHATSAPP_LINK: "https://wa.me/8801779650265",
  EMAIL: "rafsanrayhan786@gmail.com",
  SUPPORT_EMAIL: "support@artcollection.com",
  ADDRESS: "Green Shoronica Goli 362, Floor 5, Elephant Road, Dhaka-1216, Bangladesh",
  ADDRESS_SHORT: "Elephant Road, Dhaka, Bangladesh",
  LOCATION_CITY: "Dhaka",
  LOCATION_COUNTRY: "Bangladesh",
  FACEBOOK: "https://www.facebook.com/profile.php?id=100071604917284",
  INSTAGRAM: "https://www.instagram.com/artcollection.official",
  YOUTUBE: "",
  WEBSITE: "https://artcollection.com",
  ESTABLISHED: "Dhaka, Bangladesh",
  DELIVERY_TIME_DHAKA: "24–48 hours (1–2 business days)",
  DELIVERY_TIME_OUTSIDE: "2–4 business days (Nationwide)",
  RESPONSE_TIME: "Within 10–15 minutes (Always Open)",
  RETURN_WINDOW: "48 hours from delivery (Doorstep inspection allowed)",
  FOLLOWERS: "124K+ Followers on Facebook",
  RECOMMEND_RATE: "100% Quality Guaranteed",
} as const;

// Currency
export const CURRENCY = {
  CODE: "BDT",
  SYMBOL: "৳",
  LOCALE: "en-BD",
} as const;

// Coupon Codes
export const COUPON_CODES: Record<
  string,
  { type: "percent" | "flat"; value: number; label: string }
> = {
  ART10: { type: "percent", value: 10, label: "10% off on your Art Collection order" },
  EID2026: { type: "percent", value: 15, label: "15% Eid & Festive Special Discount" },
  GANGA5: { type: "percent", value: 5, label: "5% Discount on Ganga & Silk Suits" },
  FLAT200: { type: "flat", value: 200, label: "৳200 flat discount on orders over ৳3,000" },
} as const;


