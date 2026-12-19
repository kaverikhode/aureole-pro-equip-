import Link from "next/link";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/data";

export default function CTA({ title = "Need the right equipment for your process?", sub = "Share your application and requirements. Our team will recommend a suitable configuration." }: { title?: string; sub?: string }) {
  return (
    <section className="bg-white">
      <div className="wrap py-16 lg:py-20">
        <div className="relative overflow-hidden rounded-[28px] bg-[linear-gradient(135deg,#F5FAFE_0%,#E4F1FB_100%)] px-7 py-12 sm:px-12 lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/70 blur-3xl" aria-hidden />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-semibold leading-[1.1] text-aureole-slate sm:text-4xl">{title}</h2>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-slate-500">{sub}</p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn-g">Request a quote</Link>
                <a href={SITE.phoneHref} className="btn-g-o"><Phone className="h-4 w-4" aria-hidden />{SITE.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
