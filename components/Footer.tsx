import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { PRODUCTS, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-slate-300">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="slant-mark" aria-hidden />
            <span className="font-heading text-xl font-extrabold text-white">Aureole</span>
          </div>
          <p className="text-sm leading-relaxed">Aureole Process Equipment Pvt. Ltd. is a manufacturer and supplier of autoclaves, sterilizers and process equipment for pharmaceutical and industrial applications.</p>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {[["/", "Home"], ["/about", "About Us"], ["/products", "Products"], ["/industries", "Industries"], ["/quality", "Quality"], ["/contact", "Contact Us"]].map(([h, l]) => (
              <li key={h}><Link href={h} className="hover:text-brand-light transition">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Our Products</h3>
          <ul className="space-y-2 text-sm">
            {PRODUCTS.slice(0, 6).map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:text-brand-light transition">{p.name}</Link></li>
            ))}
            <li><Link href="/products" className="text-brand-light hover:underline">View All...</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" aria-hidden /><span>{SITE.address}</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 shrink-0 text-brand-light" aria-hidden /><a href={SITE.phoneHref} className="hover:text-brand-light">{SITE.phone}</a></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 shrink-0 text-brand-light" aria-hidden /><a href={`mailto:${SITE.email}`} className="hover:text-brand-light break-all">{SITE.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All Rights Reserved.</p>
          <p>Manufacturer &amp; Supplier of Autoclave &amp; Sterilizer in India</p>
        </div>
      </div>
    </footer>
  );
}
