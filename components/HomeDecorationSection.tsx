"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export default function HomeDecorationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle opposing vertical parallax & scale depth for the two decoration visuals
  const consoleY = useTransform(scrollYProgress, [0, 1], [32, -28]);
  const consoleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 1.02]);

  const vaseY = useTransform(scrollYProgress, [0, 1], [54, -44]);
  const vaseScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.01, 1.04]);

  return (
    <section
      ref={sectionRef}
      id="home-decoration"
      className="w-full bg-white text-gray-900 pt-16 sm:pt-20 pb-16 sm:pb-20 border-t border-gray-200/60 overflow-hidden"
    >
      <div className="max-w-7xl 2xl:max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ========================================================
              LEFT COLUMN: HEADER, DESCRIPTION, CTA & CONSOLE PIECE
             ======================================================== */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2 mb-6 sm:mb-7"
            >
              <h2 className="text-3xl sm:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-gray-900 font-sans">
                Home Decoration
              </h2>
              <p className="text-sm 2xl:text-base text-gray-500 font-normal">
                Transform Your Home with Beautiful Decorations
              </p>
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl font-normal mb-7 sm:mb-8"
            >
              Elevate your living spaces with our curated collection of
              handcrafted home decoration items and bespoke accent furniture,
              thoughtfully crafted to bring warmth, artistry, and refined
              character to every room. From sculptural mosaic vases and
              artisanal decorative centerpieces to tailored storage consoles,
              coffee tables, and wall accents, each piece blends fine handcraft
              detailing with durable modern finishes to complement your space
              and lifestyle.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8 sm:mb-10"
            >
              <button
                type="button"
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-8 sm:px-10 py-3.5 bg-[#338DEF] hover:bg-[#2075D8] text-white text-xs sm:text-sm font-bold tracking-wide rounded-xs shadow-md hover:shadow-lg transition-[background-color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] group font-sans cursor-pointer whitespace-nowrap"
              >
                <span>Discuss Your Decoration</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                />
              </button>
            </motion.div>

            {/* Left Visual: Modern Decorative Sideboard Console */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full -mt-2 sm:-mt-4"
            >
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { y: consoleY, scale: consoleScale }
                }
                className="relative w-full aspect-[16/10] mx-auto lg:mx-0 will-change-transform"
              >
                <Image
                  src="/assets/home-deco1.png"
                  alt="Modern decorative storage console with handcrafted ceramic vase and accent pieces"
                  fill
                  className="object-contain object-center scale-[1.18] sm:scale-[1.26] lg:scale-[1.28] select-none"
                  sizes="(max-width: 1024px) 100vw, 62vw"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: HANDCRAFTED MOSAIC DECORATIVE VASE
             ======================================================== */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <motion.div
              style={
                shouldReduceMotion
                  ? undefined
                  : { y: vaseY, scale: vaseScale }
              }
              className="relative w-full max-w-[360px] sm:max-w-[440px] lg:max-w-full pr-12 sm:pr-16 pb-11 sm:pb-14 will-change-transform"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src="/assets/home-deco2.png"
                  alt="Handcrafted mosaic floor vase for luxury home decoration"
                  fill
                  className="object-contain object-center select-none"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                />

                {/* ======================================================
                    RIGHT DIMENSION GUIDE: HEIGHT (4.5 ft)
                   ====================================================== */}
                <div
                  aria-label="Vase height 4.5 feet"
                  className="pointer-events-none select-none absolute top-[1.5%] bottom-[2.5%] -right-9 sm:-right-12 flex flex-col items-center justify-between w-10 sm:w-12"
                >
                  {/* Top End Tick */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="w-2.5 h-[1.5px] bg-gray-400 shrink-0"
                  />

                  {/* Upper Vertical Line */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[1.5px] flex-1 bg-gradient-to-b from-gray-400/90 to-gray-300/80 origin-top"
                  />

                  {/* Centered Height Label */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.88 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="py-2 text-xs sm:text-[13px] font-bold tracking-tight text-gray-900 font-sans whitespace-nowrap"
                  >
                    4.5 ft
                  </motion.span>

                  {/* Lower Vertical Line */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[1.5px] flex-1 bg-gradient-to-t from-gray-400/90 to-gray-300/80 origin-bottom"
                  />

                  {/* Bottom End Tick */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="w-2.5 h-[1.5px] bg-gray-400 shrink-0"
                  />
                </div>

                {/* ======================================================
                    BOTTOM DIMENSION GUIDE: WIDTH (3 ft)
                   ====================================================== */}
                <div
                  aria-label="Vase width 3 feet"
                  className="pointer-events-none select-none absolute -bottom-8 sm:-bottom-10 left-[5%] right-[11%] flex flex-col items-center"
                >
                  <div className="w-full flex items-center">
                    {/* Left End Tick */}
                    <motion.span
                      initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
                      whileInView={{ opacity: 1, scaleY: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-2.5 w-[1.5px] bg-gray-400 shrink-0"
                    />

                    {/* Horizontal Architectural Dimension Bar */}
                    <motion.span
                      initial={shouldReduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="h-[1.5px] flex-1 bg-gradient-to-r from-gray-400/90 via-gray-300 to-gray-400/90 origin-center"
                    />

                    {/* Right End Tick */}
                    <motion.span
                      initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0 }}
                      whileInView={{ opacity: 1, scaleY: 1 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="h-2.5 w-[1.5px] bg-gray-400 shrink-0"
                    />
                  </div>

                  {/* Centered Width Label */}
                  <motion.span
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-1.5 text-xs sm:text-[13px] font-bold tracking-tight text-gray-900 font-sans whitespace-nowrap"
                  >
                    3 ft
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
