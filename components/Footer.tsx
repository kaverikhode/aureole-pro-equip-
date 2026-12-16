import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { PRODUCTS, SITE, LOGO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[linear-gradient(180deg,#f4f9fd_0%,#eaf4fb_100%)] text-aureole-slate border-t border-slate-200/70">
      <div className="relative">
        <div className="wrap py-14 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-12 xl:gap-8">
            <div className="sm:col-span-2 xl:col-span-4">
              <Link href="/" className="inline-flex items-center bg-white px-3 py-2.5 rounded-lg border border-slate-200/80 shadow-sm">
                <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} className="h-10 sm:h-11 w-auto object-contain" />
              </Link>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-slate-600 font-medium">
                Manufacturer and supplier of autoclaves, sterilizers and process equipment for pharmaceutical, biotech and industrial applications.
              </p>
              <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#00b7f1]/20 bg-white/80 px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#00b7f1]" aria-hidden />
                <p className="text-[11px] font-semibold tracking-[0.04em] text-slate-600">Nashik, Maharashtra, India</p>
              </div>
            </div>

            <div className="xl:col-span-2">
              <h3 className="text-[11px] font-semibold tracking-[0.08em] text-aureole-slate">Company</h3>
              <ul className="mt-5 space-y-3 text-[14px]">
                {[["/","Home"],["/about","About"],["/products","Products"],["/industries","Industries"],["/infrastructure","Infrastructure"],["/quality","Quality"],["/contact","Contact"]].map(([h,l]) => (
                  <li key={h}><Link href={h} className="text-slate-600 hover:text-[#0079ac] transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>

            <div className="xl:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.08em] text-aureole-slate">Products</h3>
              <ul className="mt-5 space-y-3 text-[14px]">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`} className="text-slate-600 hover:text-[#0079ac] transition-colors">{p.name}</Link></li>
                ))}
                <li className="pt-2">
                  <Link href="/products" className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0079ac] hover:text-aureole-slate transition-colors">
                    View all products <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 xl:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.08em] text-aureole-slate">Contact</h3>
              <ul className="mt-5 space-y-5 text-[14px]">
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00b7f1]/15 bg-white text-[#0079ac]"><MapPin className="h-4 w-4" aria-hidden /></span>
                  <span className="text-slate-600 leading-relaxed">{SITE.address}</span>
                </li>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00b7f1]/15 bg-white text-[#0079ac]"><Phone className="h-4 w-4" aria-hidden /></span>
                  <div>
                    <a href={SITE.phoneHref} className="text-aureole-slate font-semibold hover:text-[#0079ac] transition-colors">{SITE.phone}</a>
                    <p className="mt-1 text-[11px] tracking-[0.04em] text-slate-500">Product enquiries</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#00b7f1]/15 bg-white text-[#0079ac]"><Mail className="h-4 w-4" aria-hidden /></span>
                  <a href={`mailto:${SITE.email}`} className="text-slate-600 hover:text-[#0079ac] transition-colors break-all">{SITE.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200/80 bg-white/60">
          <div className="wrap flex flex-col gap-3 py-5 text-[12px] font-medium tracking-[0.01em] text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[12px] text-slate-500">
              <span>Autoclave &amp; Sterilizer Manufacturer</span>
              <span className="hidden sm:block h-3 w-px bg-slate-300" aria-hidden />
              <span>India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
