"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import { PRODUCTS, SITE, LOGO } from "@/lib/data";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products", dropdown: true },
  { href: "/industries", label: "Industries" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/quality", label: "Quality" },
  { href: "/contact", label: "Contact Us" },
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
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) setDesktopProductsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setDesktopProductsOpen(false); setMobileOpen(false); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const linkBase = "relative rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40";
  const linkClass = (href: string) => `${linkBase} ${isActive(href) ? "text-brand" : "text-brand-dark hover:text-brand hover:bg-brand-pale/50"}`;

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 border-b transition-shadow ${scrolled ? "shadow-md border-slate-200" : "border-slate-200/80 shadow-sm"}`}>
      <div className="hidden md:block bg-brand-dark text-white text-xs">
        <div className="wrap flex items-center justify-between gap-4 py-2.5">
          <div className="flex items-center gap-6">
            <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-brand-light transition-colors"><Phone className="h-3.5 w-3.5 text-brand-light" aria-hidden /><span>{SITE.phone}</span></a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-brand-light transition-colors"><Mail className="h-3.5 w-3.5 text-brand-light" aria-hidden /><span>{SITE.email}</span></a>
          </div>
          <p className="text-slate-300 tracking-wide">Manufacturer &amp; Supplier in Nashik, India</p>
        </div>
      </div>

      <nav aria-label="Main navigation" className="wrap flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40" aria-label="Aureole Process Equipment home">
          <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} className="h-11 w-auto object-contain" priority />
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.dropdown ? (
              <div key={item.href} ref={productsRef} className="relative" onMouseEnter={() => setDesktopProductsOpen(true)} onMouseLeave={() => setDesktopProductsOpen(false)}>
                <button
                  type="button"
                  className={`${linkBase} inline-flex items-center gap-1.5 ${productsActive ? "text-brand" : "text-brand-dark hover:text-brand hover:bg-brand-pale/50"}`}
                  aria-haspopup="true"
                  aria-expanded={desktopProductsOpen}
                  aria-controls="desktop-products-menu"
                  onClick={() => setDesktopProductsOpen((v) => !v)}
                >
                  {item.label}
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${desktopProductsOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <div
                  id="desktop-products-menu"
                  className={`absolute left-1/2 top-full pt-3 -translate-x-1/2 transition-all duration-200 ${desktopProductsOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"}`}
                >
                  <div className="w-[340px] rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    <div className="px-3 py-2 mb-1 border-b border-slate-100">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Our Products</p>
                    </div>
                    <div className="max-h-[360px] overflow-auto py-1">
                      {PRODUCTS.map((p) => (
                        <Link key={p.slug} href={`/products/${p.slug}`} className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${pathname === `/products/${p.slug}` ? "bg-brand-pale text-brand font-semibold" : "text-slate-700 hover:bg-brand-pale/60 hover:text-brand"}`}>
                          {p.name}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-1 border-t border-slate-100 pt-2 px-1">
                      <Link href="/products" className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-brand hover:bg-brand-pale/60 transition-colors">
                        View all products <ArrowRight className="h-4 w-4" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                {item.label}
                {isActive(item.href) && <span className="absolute left-3 right-3 -bottom-[21px] h-[2px] rounded-full bg-brand" aria-hidden />}
              </Link>
            )
          )}
        </div>

        <div className="hidden lg:flex items-center gap-5">
          <a href={SITE.phoneHref} className="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-brand-dark hover:text-brand transition-colors">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-pale text-brand"><Phone className="h-4 w-4" aria-hidden /></span>
            <span>{SITE.phone}</span>
          </a>
          <Link href="/contact" className="btn-g">Get a Quote</Link>
        </div>

        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-brand-dark hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden fixed inset-0 top-[76px] z-40 transition ${mobileOpen ? "visible" : "invisible pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <button type="button" className={`absolute inset-0 bg-brand-dark/30 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`} aria-label="Close menu" onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1} />
        <div id="mobile-nav" className={`absolute right-0 top-0 h-[calc(100dvh-76px)] w-full max-w-sm bg-white border-l border-slate-200 shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex h-full flex-col overflow-y-auto px-5 py-5">
            <div className="flex flex-col gap-1">
              {NAV.map((item) =>
                item.dropdown ? (
                  <div key={item.href} className="border-b border-slate-100 pb-1">
                    <div className="flex items-center justify-between gap-2">
                      <Link href={item.href} aria-current={productsActive ? "page" : undefined} className={`flex-1 py-3 text-[15px] font-semibold ${productsActive ? "text-brand" : "text-brand-dark"}`} onClick={() => setMobileOpen(false)}>
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="grid h-10 w-10 place-items-center rounded-md text-slate-500 hover:bg-slate-50 hover:text-brand"
                        aria-label={mobileProductsOpen ? "Collapse products" : "Expand products"}
                        aria-expanded={mobileProductsOpen}
                        aria-controls="mobile-products"
                        onClick={() => setMobileProductsOpen((v) => !v)}
                      >
                        <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                    </div>
                    <div id="mobile-products" className={`overflow-hidden transition-all duration-300 ${mobileProductsOpen ? "max-h-[520px] pb-3" : "max-h-0"}`}>
                      <div className="rounded-lg bg-slate-50 border border-slate-100 p-2">
                        {PRODUCTS.map((p) => (
                          <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setMobileOpen(false)} className={`block rounded-md px-3 py-2.5 text-sm ${pathname === `/products/${p.slug}` ? "bg-white text-brand font-semibold shadow-sm" : "text-slate-700 hover:bg-white hover:text-brand"}`}>
                            {p.name}
                          </Link>
                        ))}
                        <Link href="/products" onClick={() => setMobileOpen(false)} className="mt-1 flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold text-brand">
                          View all products <ArrowRight className="h-4 w-4" aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setMobileOpen(false)} className={`border-b border-slate-100 py-3 text-[15px] font-semibold transition-colors ${isActive(item.href) ? "text-brand" : "text-brand-dark hover:text-brand"}`}>
                    {item.label}
                  </Link>
                )
              )}
            </div>

            <div className="mt-6 space-y-4">
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-g w-full justify-center">Get a Quote</Link>
              <div className="rounded-lg bg-slate-50 border border-slate-100 p-4 space-y-3 text-sm">
                <a href={SITE.phoneHref} className="flex items-center gap-3 text-slate-700 hover:text-brand"><Phone className="h-4 w-4 text-brand" aria-hidden />{SITE.phone}</a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 text-slate-700 hover:text-brand break-all"><Mail className="h-4 w-4 text-brand" aria-hidden />{SITE.email}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
