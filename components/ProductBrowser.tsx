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
      <div className="mb-8 border border-slate-200 bg-white p-4 sm:p-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500 mb-3">Filter by category</p>
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-[12px] font-bold tracking-wide transition border ${cat === c ? "bg-brand-dark text-white border-brand-dark" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400 hover:text-brand-dark"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="lg:min-w-[280px]">
          <label className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500 mb-2 block" htmlFor="product-search">Search</label>
          <input id="product-search" className="field" type="search" placeholder="Search by name..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 mb-6 text-[13px] text-slate-500">
        <span>Showing <span className="font-semibold text-brand-dark">{list.length}</span> {list.length === 1 ? "product" : "products"}</span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p, i) => <ProductCard key={p.slug} p={p} index={i} />)}</div>
      {!list.length && <p className="text-slate-500 py-14 text-center border border-dashed border-slate-300" role="status">No products match your search.</p>}
    </>
  );
}
