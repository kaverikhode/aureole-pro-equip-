import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/data";

export default function CTA({ title = "Looking for Reliable Process Equipment?", sub = "Connect with our team to discuss your requirements and discover the right engineering solution for your application." }: { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-dark py-16 text-white">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 80% 30%, #01c2fb 0, transparent 35%)" }} />
      <div className="wrap relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow !text-brand-light mb-2">Get In Touch</p>
          <h2 className="font-heading text-3xl font-extrabold text-white md:text-4xl">{title}</h2>
          <p className="mt-3 text-slate-200">{sub}</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link href="/contact" className="btn-g">Request a Quote</Link>
          <a href={SITE.phoneHref} className="btn-g-o !border-white/40 !text-white !bg-transparent hover:!bg-white/10"><Phone className="h-4 w-4" aria-hidden />{SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
