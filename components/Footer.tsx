import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight, ArrowRight } from "lucide-react";
import { PRODUCTS, SITE, LOGO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand text-white relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-[0.08]" aria-hidden />
      <div className="absolute top-0 right-0 w-72 h-72 dot-matrix opacity-[0.12] -translate-y-1/3 translate-x-1/4" aria-hidden />

      <div className="relative">
        <div className="wrap py-10 lg:py-12 border-b border-white/15">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[.22em] text-brand-pale/90">Built for critical processes</p>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                Reliable equipment. Practical engineering.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a href={SITE.phoneHref} className="text-[14px] font-semibold text-white/85 hover:text-white transition-colors">
                {SITE.phone}
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white px-6 py-3 text-[13px] font-bold tracking-wide text-brand-dark transition hover:bg-brand-pale">
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="wrap py-12 lg:py-14">
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-12 xl:gap-8">
            <div className="sm:col-span-2 xl:col-span-4">
              <Link href="/" className="inline-flex items-center bg-white px-3 py-2.5 shadow-sm">
                <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} className="h-10 sm:h-11 w-auto object-contain" />
              </Link>
              <p className="mt-6 max-w-sm text-[14px] leading-7 text-white/78">
                Manufacturer and supplier of autoclaves, sterilizers and process equipment for pharmaceutical, biotech and industrial applications.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-8 bg-brand-light" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-white/70">Nashik, Maharashtra, India</p>
              </div>
            </div>

            <div className="xl:col-span-2">
              <h3 className="text-[11px] font-bold uppercase tracking-[.18em] text-white">Company</h3>
              <ul className="mt-5 space-y-3 text-[14px]">
                {[["/", "Home"], ["/about", "About"], ["/products", "Products"], ["/industries", "Industries"], ["/infrastructure", "Infrastructure"], ["/quality", "Quality"], ["/contact", "Contact"]].map(([h, l]) => (
                  <li key={h}>
                    <Link href={h} className="group inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors">
                      <span className="h-px w-0 bg-brand-light transition-all duration-200 group-hover:w-3" aria-hidden />
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="xl:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[.18em] text-white">Products</h3>
              <ul className="mt-5 space-y-3 text-[14px]">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`} className="text-white/75 hover:text-white transition-colors">
                      {p.name}
                    </Link>
                  </li>
                ))}
                <li className="pt-1">
                  <Link href="/products" className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-brand-pale transition-colors">
                    View all products <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 xl:col-span-3">
              <h3 className="text-[11px] font-bold uppercase tracking-[.18em] text-white">Contact</h3>
              <ul className="mt-5 space-y-4 text-[14px]">
                <li className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-white/20 bg-white/5">
                    <MapPin className="h-4 w-4 text-brand-light" aria-hidden />
                  </span>
                  <span className="text-white/75 leading-6">{SITE.address}</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-white/20 bg-white/5">
                    <Phone className="h-4 w-4 text-brand-light" aria-hidden />
                  </span>
                  <div>
                    <a href={SITE.phoneHref} className="text-white hover:text-brand-pale transition-colors font-medium">{SITE.phone}</a>
                    <p className="mt-1 text-[12px] text-white/55">Call for product enquiries</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-white/20 bg-white/5">
                    <Mail className="h-4 w-4 text-brand-light" aria-hidden />
                  </span>
                  <a href={`mailto:${SITE.email}`} className="text-white/85 hover:text-white transition-colors break-all">{SITE.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-brand-dark/35 border-t border-white/10">
          <div className="wrap flex flex-col gap-3 py-5 text-[12px] text-white/60 md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="tracking-wide">Autoclave &amp; Sterilizer Manufacturer</span>
              <span className="hidden sm:block h-3 w-px bg-white/20" aria-hidden />
              <span>Made in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
