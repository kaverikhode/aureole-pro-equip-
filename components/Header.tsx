"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Phone, MapPin } from "lucide-react";
import { PRODUCTS, SITE, LOGO } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products", dropdown: true },
  { href: "/industries", label: "Industries" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement | null>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const productsActive = isActive("/products");

  useEffect(() => { setMobileOpen(false); setProductsOpen(false); setMobileProductsOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (productsRef.current && !productsRef.current.contains(e.target as Node)) setProductsOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setProductsOpen(false); setMobileOpen(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.body.style.overflow = mobileOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobileOpen]);

  return (
    <>
      {/* Sticky/fixed navbar: always visible. Default bar at top, animated pill on scroll. */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "px-3 sm:px-5 lg:px-8 pt-3" : "px-0 pt-0"}`}>
        <div className={`mx-auto border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "max-w-[1380px] rounded-2xl bg-white border-slate-200/80 shadow-[0_14px_40px_-18px_rgba(0,23,48,.22)]" : "max-w-full rounded-none bg-white border-transparent border-b-slate-100 shadow-none"}`}>
          {/* Top contact strip: visible at top, hidden on scroll */}
          <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] border-b border-slate-100/80 ${scrolled ? "max-h-0 opacity-0 border-transparent" : "max-h-10 opacity-100"}`}>
            <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-16 flex items-center justify-between gap-4 h-10 text-[10px] font-semibold tracking-[0.06em] text-slate-500">
              <div className="flex items-center gap-5">
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-[#00a6d6] transition-colors">
                  <Phone className="h-3 w-3 text-[#00a6d6]" aria-hidden /> <span className="tabular-nums">{SITE.phone}</span>
                </a>
                <span className="hidden sm:inline-flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-[#00a6d6]" aria-hidden /> Nashik, Maharashtra
                </span>
              </div>
              <a href={`mailto:${SITE.email}`} className="hidden md:inline hover:text-[#00a6d6] transition-colors">{SITE.email}</a>
            </div>
          </div>

          <nav aria-label="Main navigation" className={`mx-auto flex items-center justify-between gap-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "max-w-[1380px] h-[64px] px-5 sm:px-7" : "max-w-[1600px] h-[78px] px-6 sm:px-8 lg:px-16"}`}>
            <Link href="/" className="flex items-center shrink-0" aria-label="Aureole Process Equipment home">
              <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} priority className={`w-auto object-contain transition-all duration-500 ${scrolled ? "h-9" : "h-10 sm:h-11"}`} />
            </Link>

            <div className="hidden lg:flex items-center gap-7">
              {NAV.map((item) => {
                const active = isActive(item.href);
                return item.dropdown ? (
                  <div key={item.href} ref={productsRef} className="relative" onMouseEnter={() => setProductsOpen(true)} onMouseLeave={() => setProductsOpen(false)}>
                    <button
                      type="button"
                      className={`group relative inline-flex items-center gap-1.5 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-300 ${productsActive ? "text-[#0079ac]" : "text-slate-700 hover:text-[#0079ac]"}`}
                      aria-haspopup="true"
                      aria-expanded={productsOpen}
                      aria-controls="desktop-products-menu"
                      onClick={() => setProductsOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${productsOpen ? "rotate-180 text-[#00a6d6]" : productsActive ? "text-[#00a6d6]" : "text-slate-400"}`} aria-hidden />
                      <span className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00b7f1] to-[#1d69b0] transition-all duration-300 ${productsActive || productsOpen ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"}`} />
                    </button>

                    <AnimatePresence>
                      {productsOpen && (
                        <motion.div id="desktop-products-menu" initial={reduce ? false : { opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} className="absolute left-1/2 -translate-x-1/2 top-full pt-4">
                          <div className="w-[340px] rounded-xl bg-white border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,23,48,.28)] overflow-hidden">
                            <div className="h-[2px] bg-gradient-to-r from-[#00b7f1] to-[#1d69b0]" />
                            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between bg-white">
                              <span className="text-[12px] font-semibold tracking-[0.01em] text-slate-500">Our equipment</span>
                              <Link href="/products" className="text-[12px] font-semibold tracking-[0.01em] text-[#0079ac] hover:text-[#00a6d6] transition-colors">View all</Link>
                            </div>
                            <div className="py-2 bg-white">
                              {PRODUCTS.map((p, i) => (
                                <Link key={p.slug} href={`/products/${p.slug}`} className={`flex items-baseline gap-3 px-5 py-2.5 text-[13px] transition-colors duration-200 ${pathname === `/products/${p.slug}` ? "text-[#0079ac] bg-slate-50 font-semibold" : "text-slate-700 hover:text-[#0079ac] hover:bg-slate-50"}`}>
                                  <span className={`text-[9px] font-bold tabular-nums w-4 ${pathname === `/products/${p.slug}` ? "text-[#00a6d6]" : "text-slate-300"}`}>{String(i + 1).padStart(2, "0")}</span>
                                  <span className="font-medium">{p.name}</span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined} className={`group relative inline-flex items-center py-2 text-[14px] font-medium tracking-[0.01em] transition-colors duration-300 ${active ? "text-[#0079ac]" : "text-slate-700 hover:text-[#0079ac]"}`}>
                    {item.label}
                    <span className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#00b7f1] to-[#1d69b0] transition-all duration-300 ${active ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100"}`} />
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center">
              <Link href="/contact" className="inline-flex items-center rounded-full px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] text-white bg-[#0079ac] shadow-[0_10px_24px_-12px_rgba(0,121,172,.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#006a96]">
                Get a quote
              </Link>
            </div>

            <button type="button" className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#001730] hover:bg-slate-50 transition-colors" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen((v) => !v)}>
              <span className="relative h-5 w-5" aria-hidden>
                <span className={`absolute left-0 top-[3px] h-px w-5 bg-current transition-all duration-300 ${mobileOpen ? "top-[9px] rotate-45" : ""}`} />
                <span className={`absolute left-0 top-[9px] h-px w-5 bg-current transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-[15px] h-px w-5 bg-current transition-all duration-300 ${mobileOpen ? "top-[9px] -rotate-45" : ""}`} />
              </span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="lg:hidden fixed inset-0 z-40" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0 bg-[#001730]/20 backdrop-blur-[2px]" aria-label="Close menu" onClick={() => setMobileOpen(false)} />
            <motion.div id="mobile-nav" className={`absolute right-3 bottom-3 w-[min(360px,calc(100vw-24px))] rounded-2xl bg-white border border-slate-100 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${scrolled ? "top-[84px]" : "top-[124px]"}`} initial={reduce ? false : { x: 28, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={reduce ? { opacity: 0 } : { x: 28, opacity: 0 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex-1 overflow-y-auto px-6 py-6">
                <p className="text-[12px] font-semibold tracking-[0.01em] text-slate-400 mb-5">Navigation</p>
                <div className="flex flex-col">
                  {NAV.map((item) => item.dropdown ? (
                    <div key={item.href} className="border-b border-slate-100">
                      <div className="flex items-center justify-between">
                        <Link href={item.href} className={`flex-1 py-3.5 text-[13px] font-semibold ${productsActive ? "text-[#0079ac]" : "text-[#001730]"}`} onClick={() => setMobileOpen(false)}>{item.label}</Link>
                        <button type="button" className="h-10 w-10 grid place-items-center text-slate-400" aria-label="Toggle products" aria-expanded={mobileProductsOpen} onClick={() => setMobileProductsOpen((v) => !v)}>
                          <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${mobileProductsOpen ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {mobileProductsOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="pb-4 pl-4 ml-1 border-l border-[#00b7f1]/25 space-y-1">
                              {PRODUCTS.map((p) => <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setMobileOpen(false)} className={`block py-2 text-[13px] transition-colors ${pathname === `/products/${p.slug}` ? "text-[#0079ac] font-semibold" : "text-slate-500 hover:text-[#001730]"}`}>{p.name}</Link>)}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className={`border-b border-slate-100 py-3.5 text-[13px] font-semibold transition-colors ${isActive(item.href) ? "text-[#0079ac]" : "text-[#001730] hover:text-[#0079ac]"}`}>{item.label}</Link>
                  ))}
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 bg-slate-50/70 space-y-4">
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-[13px] font-medium tracking-[0.01em] text-white bg-[#0079ac] shadow-[0_10px_24px_-12px_rgba(0,121,172,.5)]">Get a quote</Link>
                <a href={SITE.phoneHref} className="block text-[13px] text-slate-600">{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`} className="block text-[13px] text-slate-500 break-all">{SITE.email}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer so fixed nav does not overlap content */}
      <div aria-hidden className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? "h-[84px]" : "h-[118px]"}`} />
    </>
  );
}
