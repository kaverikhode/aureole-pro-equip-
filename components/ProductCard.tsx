import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/data";

export default function ProductCard({ p, index }: { p: Product; index?: number }) {
  return (
    <article className="card group flex h-full flex-col">
      <Link href={`/products/${p.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40">
        <div className="img-frame aspect-[4/3] bg-[#f6f8fa]">
          <Image src={p.image} alt={p.name} fill className="object-contain p-6 transition duration-500 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
          <div className="absolute left-4 top-4 z-10 bg-white/95 border border-slate-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-slate-600">
            {p.category}
          </div>
          {typeof index === "number" && (
            <span className="absolute right-4 top-4 z-10 font-heading text-[11px] font-bold tabular-nums text-slate-400">{String(index + 1).padStart(2, "0")}</span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5 border-t border-slate-200/80">
        <h3 className="font-heading text-[17px] font-bold leading-snug text-brand-dark">
          <Link href={`/products/${p.slug}`} className="hover:text-brand transition-colors">{p.name}</Link>
        </h3>
        <p className="mt-2 text-[13px] leading-6 text-slate-600 flex-1">{p.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-dark hover:text-brand transition-colors">
            View details <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href={`/contact?product=${p.slug}`} className="text-[12px] font-semibold text-slate-500 hover:text-brand-dark transition-colors underline decoration-slate-300 underline-offset-4">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
