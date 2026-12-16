"use client";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { PRODUCTS } from "@/lib/data";

const CATS = ["All", "Sterilization", "Process Equipment", "Utilities"] as const;

export default function ProductBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = useMemo(() => PRODUCTS.filter((p) => (cat === "All" || p.category === cat) && (p.name + p.summary).toLowerCase().includes(q.toLowerCase())), [q, cat]);
  return (
    <>
      <div className="mb-10 border border-slate-100 bg-white p-5 sm:p-6 g-top flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-slate-400 mb-4">Filter by category</p>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2.5 text-[10px] font-black font-heading uppercase tracking-[0.14em] transition border ${cat === c ? "bg-gradient-to-r from-aureole-accent to-aureole-primary text-white border-transparent" : "bg-white text-slate-500 border-slate-200 hover:border-aureole-cyan/40 hover:text-aureole-slate"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:min-w-[300px]">
          <label className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-slate-400 mb-2 block" htmlFor="product-search">Search</label>
          <input id="product-search" className="field" type="search" placeholder="Search by name..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 mb-6">
        <span className="text-[11px] font-black font-heading uppercase tracking-[0.16em] text-slate-400">Showing <span className="text-aureole-slate">{list.length}</span> {list.length === 1 ? "product" : "products"}</span>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}</div>
      {!list.length && <p className="text-slate-500 py-14 text-center border border-dashed border-slate-200" role="status">No products match your search.</p>}
    </>
  );
}
