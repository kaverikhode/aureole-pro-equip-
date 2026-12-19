"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

// Cut-out product photos (background removed) in /public/images/products/cutout
const LEFT = { src: "/images/products/cutout/pure-steam-generator.png", alt: "Pure Steam Generator", href: "/products/pure-steam-generator", w: 464, h: 910 };
const RIGHT = { src: "/images/products/cutout/super-heated-water-spray-sterilizer.png", alt: "Horizontal sterilizer", href: "/products/sterilizer", w: 926, h: 754 };

export default function HeroFrame() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const r = (to: number) => (reduce ? [0, 0] : [0, to]);
  const textY = useTransform(scrollYProgress, [0, 1], r(120));
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], reduce ? [1, 1] : [1, 0]);
  const leftY = useTransform(scrollYProgress, [0, 1], r(-60));
  const rightY = useTransform(scrollYProgress, [0, 1], r(-140));

  const product = (p: typeof LEFT, delay: number) => (
    <motion.div initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay, ease: EASE }}>
      <Link href={p.href} className="group relative block" aria-label={p.alt}>
        <Image src={p.src} alt={p.alt} width={p.w} height={p.h} priority className="relative z-10 h-auto w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2" quality={95} sizes="(max-width: 768px) 60vw, 520px" />
        {/* soft floor shadow */}
        <span className="absolute -bottom-3 left-1/2 h-6 w-[80%] -translate-x-1/2 rounded-[100%] bg-[#001529]/25 blur-xl" aria-hidden />
      </Link>
    </motion.div>
  );

  return (
    <section ref={ref} className="overflow-x-clip px-3 pb-10 pt-3 sm:px-8 sm:pt-5 lg:px-16">
      <div className="relative mx-auto flex h-[clamp(620px,calc(100svh-40px),860px)] max-w-[1440px] flex-col items-center justify-center rounded-[32px] border border-slate-200/80 bg-white sm:rounded-[44px]">
        {/* Middle: two offset lines + small text on a thin rule */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative z-20 w-full max-w-[900px] px-6 pt-16 text-[#001529]">
          <h1 className="font-display font-medium leading-[1] tracking-[-0.035em]" style={{ fontSize: "clamp(3rem, 8.5vw, 7.5rem)" }}>
            <motion.span className="block text-center sm:-translate-x-[14%]" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
              Sterility,
            </motion.span>
            <motion.span className="block text-center text-[#0079ac] sm:translate-x-[14%]" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: EASE }}>
              engineered.
            </motion.span>
          </h1>
          <motion.div className="mx-auto mt-8 w-fit sm:-translate-x-[10%]" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.35 }}>
            <p className="text-center text-[14px] text-slate-500 sm:text-[15px]">Autoclaves, sterilizers &amp; process systems</p>
          </motion.div>
        </motion.div>

        {/* Left product: lower, overlapping the left edge */}
        <motion.div style={{ y: leftY }} className="absolute bottom-[5%] left-[-14px] z-10 w-[clamp(96px,15vw,230px)] sm:left-[-34px] lg:left-[-48px]">
          {product(LEFT, 0.25)}
        </motion.div>

        {/* Right product: higher, overlapping the right edge */}
        <motion.div style={{ y: rightY }} className="absolute right-[-14px] top-[20%] z-10 w-[clamp(160px,26vw,400px)] max-sm:bottom-[5%] max-sm:top-auto sm:right-[-34px] lg:right-[-52px]">
          {product(RIGHT, 0.4)}
        </motion.div>
      </div>
    </section>
  );
}
