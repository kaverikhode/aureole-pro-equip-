"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const productsActive = isActive("/products");

  useEffect(() => { setMobileOpen(false); setDesktopProductsOpen(false); setMobileProductsOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onDown = (e: MouseEvent) => { if (productsRef.current && !productsRef.current.contains(e.target as Node)) setDesktopProductsOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setDesktopProductsOpen(false); setMobileOpen(false); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { document.body.style.overflow = mobileOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobileOpen]);

  const linkClass = (href: string) =>
    `relative py-6 text-[13px] font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${isActive(href) ? "text-brand-dark" : "text-slate-600 hover:text-brand-dark"}`;

  return (
    <header className={`sticky top-0 z-50 bg-white border-b transition-shadow duration-200 ${scrolled ? "shadow-[0_6px_18px_-14px_rgba(0,21,41,.35)] border-slate-200" : "border-slate-200/90"}`}>
      <div className="hidden md:block bg-brand-dark text-white">
        <div className="wrap flex items-center justify-between gap-6 py-2 text-[11px] tracking-[.04em]">
          <div className="flex items-center gap-6">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"><Phone className="h-3.5 w-3.5 text-brand-light" aria-hidden /><span className="font-semibold text-white">{SITE.phone}</span></a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors"><Mail className="h-3.5 w-3.5 text-brand-light" aria-hidden /><span>{SITE.email}</span></a>
          </div>
          <p className="text-slate-300 uppercase tracking-[.16em] text-[10px] font-semibold">Process Equipment Manufacturing &middot; Nashik, India</p>
        </div>
      </div>

      <nav aria-label="Main navigation" className="wrap flex h-[78px] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40" aria-label="Aureole Process Equipment home">
          <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} className="h-11 w-auto object-contain" priority />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {NAV.map((item) =>
            item.dropdown ? (
              <div key={item.href} ref={productsRef} className="relative" onMouseEnter={() => setDesktopProductsOpen(true)} onMouseLeave={() => setDesktopProductsOpen(false)}>
                <button
                  type="button"
                  className={`${linkClass(item.href)} inline-flex items-center gap-1.5`}
                  aria-haspopup="true"
                  aria-expanded={desktopProductsOpen}
                  aria-controls="desktop-products-menu"
                  onClick={() => setDesktopProductsOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopProductsOpen ? "rotate-180" : ""}`} aria-hidden />
                  {productsActive && <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-brand" aria-hidden />}
                </button>
                <div id="desktop-products-menu" className={`absolute left-0 top-full pt-0 transition-all duration-150 ${desktopProductsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"}`}>
                  <div className="w-[360px] border border-slate-200 border-t-2 border-t-brand bg-white shadow-[0_18px_40px_-20px_rgba(0,21,41,.35)]">
                    <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Product Range</p>
                      <span className="text-[10px] font-semibold text-brand">{PRODUCTS.length} products</span>
                    </div>
                    <div className="max-h-[360px] overflow-auto py-2">
                      {PRODUCTS.map((p, i) => (
                        <Link key={p.slug} href={`/products/${p.slug}`} className={`flex items-baseline gap-3 px-5 py-2.5 text-[13px] transition-colors ${pathname === `/products/${p.slug}` ? "bg-brand-pale/60 text-brand font-semibold" : "text-slate-700 hover:bg-slate-50 hover:text-brand"}`}>
                          <span className="text-[10px] font-bold tabular-nums text-slate-400 w-4">{String(i + 1).padStart(2, "0")}</span>
                          <span>{p.name}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="border-t border-slate-100 px-5 py-3">
                      <Link href="/products" className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-dark hover:text-brand transition-colors">
                        View all products <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                {item.label}
                {isActive(item.href) && <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-brand" aria-hidden />}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <a href={SITE.phoneHref} className="hidden xl:block text-right leading-tight">
            <span className="block text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Call for enquiry</span>
            <span className="block text-sm font-bold text-brand-dark hover:text-brand transition-colors">{SITE.phone}</span>
          </a>
          <Link href="/contact" className="btn-g">Get a Quote</Link>
        </div>

        <button type="button" className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-slate-300 text-brand-dark hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div className={`lg:hidden fixed inset-0 top-[78px] z-40 transition ${mobileOpen ? "visible" : "invisible pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <button type="button" className={`absolute inset-0 bg-brand-dark/25 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`} aria-label="Close menu" onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1} />
        <div id="mobile-nav" className={`absolute right-0 top-0 h-[calc(100dvh-78px)] w-full max-w-[360px] bg-white border-l border-slate-200 shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex h-full flex-col overflow-y-auto">
            <div className="px-5 py-4 border-b border-slate-100 bg-slate-50">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Navigation</p>
            </div>
            <div className="flex flex-col px-5">
              {NAV.map((item) =>
                item.dropdown ? (
                  <div key={item.href} className="border-b border-slate-100">
                    <div className="flex items-center justify-between gap-2">
                      <Link href={item.href} aria-current={productsActive ? "page" : undefined} className={`flex-1 py-3.5 text-[14px] font-semibold ${productsActive ? "text-brand" : "text-brand-dark"}`} onClick={() => setMobileOpen(false)}>{item.label}</Link>
                      <button type="button" className="grid h-10 w-10 place-items-center text-slate-500 hover:text-brand" aria-label={mobileProductsOpen ? "Collapse products" : "Expand products"} aria-expanded={mobileProductsOpen} aria-controls="mobile-products" onClick={() => setMobileProductsOpen((v) => !v)}>
                        <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </div>
                    <div id="mobile-products" className={`overflow-hidden transition-all duration-300 ${mobileProductsOpen ? "max-h-[560px] pb-3" : "max-h-0"}`}>
                      <div className="border-l-2 border-brand/20 ml-1 pl-3 space-y-0.5">
                        {PRODUCTS.map((p) => (
                          <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setMobileOpen(false)} className={`block py-2 text-[13px] ${pathname === `/products/${p.slug}` ? "text-brand font-semibold" : "text-slate-600 hover:text-brand"}`}>{p.name}</Link>
                        ))}
                        <Link href="/products" onClick={() => setMobileOpen(false)} className="inline-flex items-center gap-2 pt-2 text-[13px] font-bold text-brand-dark">View all products <ArrowRight className="h-3.5 w-3.5" aria-hidden /></Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setMobileOpen(false)} className={`border-b border-slate-100 py-3.5 text-[14px] font-semibold transition-colors ${isActive(item.href) ? "text-brand" : "text-brand-dark hover:text-brand"}`}>{item.label}</Link>
                )
              )}
            </div>
            <div className="mt-auto p-5 space-y-4 border-t border-slate-100 bg-slate-50">
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-g w-full justify-center">Request a Quote</Link>
              <div className="space-y-2.5 text-[13px]">
                <a href={SITE.phoneHref} className="flex items-center gap-3 text-slate-700"><Phone className="h-4 w-4 text-brand" aria-hidden />{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-slate-700 break-all"><Mail className="h-4 w-4 text-brand" aria-hidden />{SITE.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
