import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/data";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="card group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image src={p.image} alt={p.name} fill className="object-contain p-4 transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw" />
        <div className="absolute left-0 top-0 h-1 w-full" style={{ background: "linear-gradient(90deg,#01c2fb,#1d69b0)" }} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-brand mb-1">{p.category}</p>
        <h3 className="font-heading text-lg font-bold text-brand-dark leading-snug">{p.name}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{p.summary}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/products/${p.slug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-mid">
            Read More <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href={`/contact?product=${p.slug}`} className="text-sm font-semibold text-slate-500 hover:text-brand-dark">Enquire</Link>
        </div>
      </div>
    </article>
  );
}
