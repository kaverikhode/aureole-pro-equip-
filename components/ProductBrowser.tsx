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
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? "text-white shadow" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`} style={cat === c ? { background: "linear-gradient(135deg,#01c2fb,#1d69b0)" } : undefined}>
              {c}
            </button>
          ))}
        </div>
        <input className="field md:max-w-xs" type="search" placeholder="Search products..." aria-label="Search products" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      {!list.length && <p className="text-slate-500 py-10 text-center" role="status">No products match your search.</p>}
    </>
  );
}
