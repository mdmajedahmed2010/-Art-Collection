/**
 * Art Collection — Order Tracking Page
 * Public — no login required
 * Track with Order Number (AC-XXXX) + Phone
 */

import type { Metadata } from "next";
import { TrackOrderForm } from "@/components/order/track-order-form";

export const metadata: Metadata = {
  title: "Track Your Order — Art Collection | Women's Fashion",
  description: "Track your Art Collection order delivery status with your order number and phone number.",
};

export default function TrackOrderPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-md mx-auto text-center space-y-8">
        <div className="space-y-2">
          <span className="inline-block px-3 py-1 bg-pink-100 text-[#BE185D] text-[10px] font-bold uppercase tracking-widest rounded-full">
            🌸 LIVE ORDER TRACKING 🌸
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 font-serif">Track Your Order</h1>
          <p className="text-sm text-gray-600">
            অর্ডার নাম্বার এবং ফোন নম্বর দিয়ে আপনার অর্ডারের বর্তমান অবস্থা জানুন। কোনো লগইন প্রয়োজন নেই।
          </p>
        </div>

        <TrackOrderForm />
      </div>
    </div>
  );
}

