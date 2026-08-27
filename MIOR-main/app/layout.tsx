import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/json-ld";
import { Toaster } from "@/components/ui/sonner";
import NextTopLoader from "nextjs-toploader";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { CartSyncManager } from "@/components/cart/cart-sync-manager";
import { unstable_cache } from "next/cache";
import { ServiceWorkerRegistry } from "@/components/pwa/service-worker-registry";
import { PostHogProvider } from "@/components/analytics/posthog-provider";

// Body font — clean, modern, highly readable geometric sans
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Heading font — luxury editorial serif for artisan slow fashion brand
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

// Global metadata — Art Collection
export const metadata: Metadata = {
  title: {
    default: "Art Collection — Women's Fashion | Exclusive Three-Piece & Boutique Suits Bangladesh",
    template: "%s — Art Collection",
  },
  description:
    "Art Collection (Elephant Road, Dhaka) — Exclusive 3-Piece Sets, Ganga Silk-Cotton, Rangriti Modal Handwork & Shibori Tie-Dye. Nationwide Cash on Delivery with live doorstep verification across Bangladesh.",
  keywords: [
    "Art Collection",
    "Art Collection BD",
    "Art Collection Elephant Road",
    "Women's Fashion Bangladesh",
    "Ganga 3 Piece",
    "Rangriti Modal Kurti",
    "Three Piece Collection Dhaka",
    "Shibori Tie Dye Dress",
    "Cash on Delivery Clothing BD",
    "Boutique Three Piece Bangladesh",
    "Style That Speaks Who You Are",
    "Fashion That Makes You Shine",
  ],
  authors: [{ name: "Art Collection", url: "https://www.facebook.com/profile.php?id=100071604917284" }],
  creator: "Art Collection",
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "Art Collection",
    title: "Art Collection — Women's Fashion",
    description:
      "মেয়েদের ফ্যাশনে নতুনত্বের ছোঁয়া 💫 ঘরে বসেই পছন্দের ড্রেস 🌸 সারা দেশে ক্যাশ অন ডেলিভারি এবং দেখে নেওয়ার সুবিধা।",
    images: ["/mior-assets/banner.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Art Collection",
  },
};

export const viewport: Viewport = {
  themeColor: "#BE185D",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const userId = session?.user?.id;

  const getFavicon = unstable_cache(
    async () => {
      try {
        const setting = await prisma.siteSetting.findUnique({
          where: { key: "store_favicon" },
        });
        if (setting && setting.value) {
          return String(setting.value).replace(/['"]/g, "");
        }
      } catch {
        console.error("Failed to load favicon setting");
      }
      return "/mior-assets/logo.jpg";
    },
    ["favicon_setting"],
    { revalidate: 3600, tags: ["site_settings"] }
  );

  const faviconUrl = await getFavicon();

  return (
    <html
      lang="en"
      className={cn("h-full", dmSans.variable, cormorant.variable)}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href={faviconUrl} />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased bg-background text-foreground">
        <CartSyncManager userId={userId} />
        {/* Skip to main content — Accessibility (WCAG AA) */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <NextTopLoader
          color="#E11D74"
          height={2.5}
          showSpinner={false}
          shadow="0 0 10px #E11D74,0 0 5px #7C3AED"
        />
        {/* Structured Data — SEO */}
        <OrganizationJsonLd />
        <WebsiteJsonLd />
        {children}
        <Toaster position="top-right" richColors closeButton />
        <PostHogProvider />
        <ServiceWorkerRegistry />
      </body>
    </html>
  );
}
