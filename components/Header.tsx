"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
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

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Top of the page: a rounded white bar (on the home page it sits inside the hero frame).
 * After scrolling: the same bar moves to the bottom of the screen.
 */
export default function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetProducts, setSheetProducts] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => { setProductsOpen(false); setSheetOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setProductsOpen(false); setSheetOpen(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.body.style.overflow = sheetOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [sheetOpen]);

  const open = () => { if (closeTimer.current) clearTimeout(closeTimer.current); setProductsOpen(true); };
  const close = () => { closeTimer.current = setTimeout(() => setProductsOpen(false), 140); };

  const productsMenu = (up: boolean) => (
    <AnimatePresence>
      {productsOpen && (
        <div className={`absolute left-1/2 -translate-x-1/2 ${up ? "bottom-full pb-3" : "top-full pt-3"}`}>
          <motion.div
            id="products-menu"
            initial={reduce ? false : { opacity: 0, y: up ? 8 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: up ? 6 : -6 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="w-[300px] overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-[0_24px_60px_-20px_rgba(0,21,41,0.35)]"
          >
            {PRODUCTS.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className={`block px-5 py-2.5 text-[14px] transition-colors ${pathname === `/products/${p.slug}` ? "bg-[#F0F7FD] font-medium text-[#0079ac]" : "text-[#001529]/80 hover:bg-[#F0F7FD] hover:text-[#0079ac]"}`}>
                {p.name}
              </Link>
            ))}
            <div className="mx-5 my-1 h-px bg-slate-100" />
            <Link href="/products" className="block px-5 py-2.5 text-[14px] font-medium text-[#0079ac] hover:bg-[#F0F7FD]">View all products</Link>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  const bar = (bottom: boolean) => (
    <nav
      aria-label="Main navigation"
      className={`flex h-[68px] items-center justify-between gap-6 rounded-2xl border border-[#001529]/[0.06] bg-white/90 px-5 backdrop-blur-md sm:px-6 ${
        bottom ? "mx-0 shadow-[0_-6px_40px_-16px_rgba(0,21,41,0.35)] sm:mx-3" : "mx-3 mt-3 shadow-[0_10px_30px_-20px_rgba(0,21,41,0.3)] sm:mx-8 sm:mt-5"
      }`}
    >
      <Link href="/" className="flex shrink-0 items-center" aria-label="Aureole Process Equipment home">
        <Image src={LOGO} alt="Aureole Process Equipment logo" width={150} height={48} priority className="h-10 w-auto object-contain" />
      </Link>
      <div className="hidden items-center gap-1 lg:flex">
        {NAV.map((item) =>
          item.dropdown ? (
            <div key={item.href} className="relative" onMouseEnter={open} onMouseLeave={close}>
              <button type="button" onClick={() => setProductsOpen((v) => !v)} aria-expanded={productsOpen} aria-controls="products-menu" className={`group relative inline-flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium transition-colors ${isActive(item.href) ? "text-[#0079ac]" : "text-[#001529]/75 hover:text-[#0079ac]"}`}>
                {item.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${productsOpen !== bottom ? "rotate-180" : ""}`} aria-hidden />
                <span className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-[#0079ac] transition-transform duration-300 ${isActive(item.href) || productsOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </button>
              {productsMenu(bottom)}
            </div>
          ) : (
            <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={`group relative px-3.5 py-2 text-[14px] font-medium transition-colors ${isActive(item.href) ? "text-[#0079ac]" : "text-[#001529]/75 hover:text-[#0079ac]"}`}>
              {item.label}
              <span className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-[#0079ac] transition-transform duration-300 ${isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          )
        )}
      </div>
      <button type="button" onClick={() => setSheetOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-[#F0F7FD] text-[#001529] lg:hidden" aria-label="Open menu" aria-expanded={sheetOpen} aria-controls="nav-sheet">
        <Menu className="h-5 w-5" aria-hidden />
      </button>
    </nav>
  );

  return (
    <>
      <AnimatePresence initial={false} mode="popLayout">
        {!scrolled ? (
          /* ---------- Top of the page ---------- */
          <motion.header
            key="top"
            initial={reduce ? false : { y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: -24, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute inset-x-0 top-0 z-50"
          >
            <div className="mx-auto max-w-[1440px] px-3 pt-3 sm:px-8 sm:pt-5 lg:px-16">{bar(false)}</div>
          </motion.header>
        ) : (
          /* ---------- After scrolling: the same bar, at the bottom ---------- */
          <motion.header
            key="bottom"
            initial={reduce ? false : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-50 pb-[env(safe-area-inset-bottom)]"
          >
            <div className="mx-auto max-w-[1440px] px-3 pb-3 sm:px-8 sm:pb-4 lg:px-16">{bar(true)}</div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Phone menu sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0 bg-[#001529]/30 backdrop-blur-[2px]" aria-label="Close menu" onClick={() => setSheetOpen(false)} />
            <motion.div id="nav-sheet" role="dialog" aria-label="Menu" className="absolute inset-x-3 bottom-3 max-h-[82vh] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl" initial={reduce ? false : { y: "100%" }} animate={{ y: 0 }} exit={reduce ? { opacity: 0 } : { y: "100%" }} transition={{ duration: 0.32, ease: EASE }}>
              <div className="mb-2 flex items-center justify-between">
                <Image src={LOGO} alt="Aureole Process Equipment logo" width={120} height={40} className="h-9 w-auto object-contain" />
                <button type="button" onClick={() => setSheetOpen(false)} className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-[#001529]" aria-label="Close menu">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
              {NAV.map((item) =>
                item.dropdown ? (
                  <div key={item.href} className="border-b border-slate-100">
                    <button type="button" onClick={() => setSheetProducts((v) => !v)} aria-expanded={sheetProducts} className={`flex w-full items-center justify-between py-3.5 text-[17px] font-medium ${isActive(item.href) ? "text-[#0079ac]" : "text-[#001529]"}`}>
                      {item.label}
                      <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${sheetProducts ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                    {sheetProducts && (
                      <div className="mb-3 ml-1 border-l-2 border-[#e3f3fd] pl-4">
                        {PRODUCTS.map((p) => (
                          <Link key={p.slug} href={`/products/${p.slug}`} className="block py-2 text-[15px] text-slate-600">{p.name}</Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} className={`block border-b border-slate-100 py-3.5 text-[17px] font-medium ${isActive(item.href) ? "text-[#0079ac]" : "text-[#001529]"}`}>
                    {item.label}
                  </Link>
                )
              )}
              <a href={SITE.phoneHref} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#0079ac] py-3.5 text-[15px] font-medium text-white">
                <Phone className="h-4 w-4" aria-hidden /> {SITE.phone}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Other pages start below the top bar; the home hero frame holds the bar inside it */}
      {pathname !== "/" && <div aria-hidden className="h-[104px] sm:h-[116px]" />}
    </>
  );
}
