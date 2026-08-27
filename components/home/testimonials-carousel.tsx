"use client";

/**
 * Sew In Style — Testimonials Carousel (Extracted from home-client.tsx)
 * Auto-rotating carousel with pause on hover and Framer Motion.
 */

import { useState, useEffect, useCallback } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/* ──────────────── Types ──────────────── */

export interface Testimonial {
  quote: string;
  author: string;
  designation: string;
  stars: number;
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[];
}

/* ──────────────── Animation Variants ──────────────── */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const slideVariants: any = {
  enter: { opacity: 0, y: 20 },
  center: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

/* ──────────────── Component ──────────────── */

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  // Auto-slide with pause on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goToNext, 6000);
    return () => clearInterval(timer);
  }, [isPaused, goToNext]);

  const current = testimonials[activeIndex];
  if (!current) return null;

  return (
    <section className="py-16 md:py-24 bg-[#FCF9FA] border-b border-pink-100">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px 0px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="container mx-auto px-4 md:px-12 lg:px-16 max-w-5xl"
      >
        {/* Heading */}
        <div className="text-center max-w-sm mx-auto mb-8 md:mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#BE185D] font-bold">
            🌸 গ্রাহকদের রিভিউ • CUSTOMER REVIEWS
          </p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 font-serif mt-2">
            Loved by 124K+ Happy Customers
          </h2>
        </div>

        {/* Testimonial card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative p-6 md:p-12 bg-white border border-pink-100 shadow-md rounded-2xl text-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Stars */}
          <div className="flex gap-1 justify-center mb-5 text-amber-400">
            {[...Array(current.stars)].map((_, i) => (
              <Star
                key={i}
                className="h-5 w-5 fill-current animate-[scaleIn_0.3s_ease-out_forwards]"
                style={{ animationDelay: `${i * 80}ms` }}
              />
            ))}
          </div>

          {/* Quote with AnimatePresence */}
          <AnimatePresence mode="wait">
            <motion.p
              key={activeIndex}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-sm sm:text-base md:text-lg text-gray-800 font-medium leading-relaxed font-serif max-w-2xl mx-auto italic"
            >
              &ldquo;{current.quote}&rdquo;
            </motion.p>
          </AnimatePresence>

          {/* Author */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`author-${activeIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6"
            >
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#BE185D]">
                {current.author}
              </h4>
              <p className="text-[11px] text-gray-500 font-medium mt-0.5">{current.designation}</p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2.5 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? "w-7 bg-gradient-to-r from-[#BE185D] to-[#7C3AED]" : "w-2 bg-pink-200 hover:bg-pink-300"
                }`}
                aria-label={`Testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
