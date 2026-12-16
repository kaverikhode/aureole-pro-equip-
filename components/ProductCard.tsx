import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/data";

export default function ProductCard({ p, index }: { p: Product; index?: number }) {
  return (
    <article className="card g-top group flex h-full flex-col bg-white">
      <Link href={`/products/${p.slug}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aureole-cyan/40">
        <div className="img-frame aspect-[4/3] bg-aureole-surface">
          <Image src={p.image} alt={p.name} fill className="object-contain p-7 transition duration-500 group-hover:scale-[1.03]" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
          <div className="absolute left-4 top-4 z-10 bg-white border border-slate-100 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-aureole-blue">
            {p.category}
          </div>
          {typeof index === "number" && (
            <span className="absolute right-4 top-4 z-10 text-[10px] font-black font-heading tabular-nums tracking-[0.12em] text-slate-300">{String(index + 1).padStart(2, "0")}</span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6 border-t border-slate-100">
        <h3 className="font-sans text-xl font-semibold tracking-tight text-aureole-slate leading-snug">
          <Link href={`/products/${p.slug}`} className="hover:text-aureole-cyan transition-colors">{p.name}</Link>
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-slate-500 flex-1">{p.summary}</p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-2 text-[10px] font-black font-heading uppercase tracking-[0.18em] text-aureole-slate hover:text-aureole-cyan transition-colors">
            View details <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href={`/contact?product=${p.slug}`} className="text-[10px] font-black font-heading uppercase tracking-[0.16em] text-slate-400 hover:text-aureole-slate transition-colors">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
