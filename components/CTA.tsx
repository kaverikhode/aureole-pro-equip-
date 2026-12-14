import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/data";

export default function CTA({ title = "Need the right equipment for your process?", sub = "Share your application and requirements. Our team will recommend a suitable configuration." }: { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      <div className="absolute inset-0 grid-lines opacity-[0.07]" aria-hidden />
      <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-white/10 hidden lg:block" aria-hidden>
        <div className="absolute inset-0 dot-matrix opacity-30" />
      </div>
      <div className="wrap relative py-14 md:py-16">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[.22em] text-brand-light">Project Enquiry</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-[1.1] text-white md:text-4xl max-w-2xl">{title}</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-300">{sub}</p>
          </div>
          <div className="lg:col-span-5 lg:flex lg:flex-col lg:items-start lg:pl-10">
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-brand-light px-6 py-3 text-[13px] font-bold tracking-wide text-brand-dark transition hover:bg-white">
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 border border-white/25 px-6 py-3 text-[13px] font-bold tracking-wide text-white transition hover:border-white/60 hover:bg-white/5">
                <Phone className="h-4 w-4" aria-hidden />{SITE.phone}
              </a>
            </div>
            <p className="mt-5 text-[12px] text-slate-400">Or email <a href={`mailto:${SITE.email}`} className="text-slate-200 underline underline-offset-4 decoration-white/30 hover:decoration-brand-light">{SITE.email}</a></p>
          </div>
        </div>
      </div>
    </section>
  );
}
