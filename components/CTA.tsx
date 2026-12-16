import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";

export default function CTA({ title = "Need the right equipment for your process?", sub = "Share your application and requirements. Our team will recommend a suitable configuration." }: { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-aureole-slate text-white">
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #01C2FB 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-aureole-primary/30 to-transparent" aria-hidden />
      <div className="wrap relative py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-line">Project Enquiry</p>
            <h2 className="mt-5 font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-white max-w-3xl">{title}</h2>
            <p className="mt-5 max-w-xl text-[15px] font-medium leading-relaxed text-slate-300">{sub}</p>
          </div>
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-start lg:pl-8">
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="btn-g">Request a Quote <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-3 border border-white/25 px-7 py-3.5 text-[10px] font-black font-heading uppercase tracking-[0.2em] text-white transition duration-300 hover:border-aureole-accent hover:text-aureole-accent">
                <Phone className="h-4 w-4" aria-hidden />{SITE.phone}
              </a>
            </div>
            <p className="mt-6 text-[12px] text-slate-400">Or email <a href={`mailto:${SITE.email}`} className="text-white/85 underline decoration-white/20 underline-offset-4 hover:text-aureole-accent">{SITE.email}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
