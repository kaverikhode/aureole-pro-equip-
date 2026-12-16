import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, ArrowUpRight, ArrowRight } from "lucide-react";
import { PRODUCTS, SITE, LOGO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white bg-gradient-to-br from-[#0b3f7d] to-aureole-primary">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden select-none" aria-hidden>
        <p className="font-questrial font-bold text-[31vw] leading-none tracking-tighter text-aureole-accent opacity-[0.07] translate-y-[18%] whitespace-nowrap">aureole</p>
      </div>

      <div className="relative">
        <div className="wrap py-10 lg:py-12 border-b border-white/10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow !text-white/70 before:!bg-white/30">Engineering for critical processes</p>
              <h2 className="mt-5 font-heading text-3xl sm:text-4xl font-[950] uppercase tracking-tighter leading-none text-white">
                Reliable equipment.
                <span className="block text-aureole-accent">Practical engineering.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a href={SITE.phoneHref} className="text-[14px] font-semibold text-white/85 hover:text-aureole-accent transition-colors">{SITE.phone}</a>
              <Link href="/contact" className="btn-g !bg-white !text-aureole-slate !shadow-none hover:!bg-aureole-surface" style={{ background: '#ffffff' }}>
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>

        <div className="wrap py-14 lg:py-16">
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-12 xl:gap-8">
            <div className="sm:col-span-2 xl:col-span-4">
              <Link href="/" className="inline-flex items-center bg-white px-3 py-2.5">
                <Image src={LOGO} alt="Aureole Process Equipment logo" width={180} height={56} className="h-10 sm:h-11 w-auto object-contain" />
              </Link>
              <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-white/75 font-medium">
                Manufacturer and supplier of autoclaves, sterilizers and process equipment for pharmaceutical, biotech and industrial applications.
              </p>
              <div className="mt-6 inline-flex items-center gap-3 border border-white/15 bg-white/5 px-4 py-3">
                <span className="h-2 w-2 rounded-full bg-aureole-accent" aria-hidden />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">Nashik, Maharashtra, India</p>
              </div>
            </div>

            <div className="xl:col-span-2">
              <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-white">Company</h3>
              <ul className="mt-6 space-y-3 text-[14px]">
                {[["/","Home"],["/about","About"],["/products","Products"],["/industries","Industries"],["/infrastructure","Infrastructure"],["/quality","Quality"],["/contact","Contact"]].map(([h,l]) => (
                  <li key={h}><Link href={h} className="text-white/70 hover:text-aureole-accent transition-colors">{l}</Link></li>
                ))}
              </ul>
            </div>

            <div className="xl:col-span-3">
              <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-white">Products</h3>
              <ul className="mt-6 space-y-3 text-[14px]">
                {PRODUCTS.slice(0, 6).map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`} className="text-white/70 hover:text-aureole-accent transition-colors">{p.name}</Link></li>
                ))}
                <li className="pt-2">
                  <Link href="/products" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.16em] text-white hover:text-aureole-accent transition-colors">
                    View all products <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-2 xl:col-span-3">
              <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-white">Contact</h3>
              <ul className="mt-6 space-y-5 text-[14px]">
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-white/15 bg-white/5"><MapPin className="h-4 w-4 text-aureole-accent" aria-hidden /></span>
                  <span className="text-white/75 leading-relaxed">{SITE.address}</span>
                </li>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-white/15 bg-white/5"><Phone className="h-4 w-4 text-aureole-accent" aria-hidden /></span>
                  <div>
                    <a href={SITE.phoneHref} className="text-white font-semibold hover:text-aureole-accent transition-colors">{SITE.phone}</a>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-white/45">Product enquiries</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center border border-white/15 bg-white/5"><Mail className="h-4 w-4 text-aureole-accent" aria-hidden /></span>
                  <a href={`mailto:${SITE.email}`} className="text-white/80 hover:text-aureole-accent transition-colors break-all">{SITE.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#000a12] border-t border-white/5">
          <div className="wrap flex flex-col gap-3 py-5 text-[11px] font-medium tracking-wide text-slate-400 md:flex-row md:items-center md:justify-between">
            <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 uppercase tracking-[0.14em] text-[10px]">
              <span>Autoclave &amp; Sterilizer Manufacturer</span>
              <span className="hidden sm:block h-3 w-px bg-white/15" aria-hidden />
              <span>India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
