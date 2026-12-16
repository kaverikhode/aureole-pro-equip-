import Link from "next/link";

export default function PageHead({ title, sub, crumbs, label = "Aureole Process Equipment" }: { title: string; sub?: string; crumbs?: { label: string; href?: string }[]; label?: string }) {
  return (
    <div className="relative overflow-hidden bg-[#f7fbfe] border-b border-slate-200/70">
      <div className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(rgba(0,121,172,0.18) 1px, transparent 1px)", backgroundSize: "28px 28px" }} aria-hidden />
      <div className="absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#00b7f1]/10 blur-3xl" aria-hidden />
      <div className="wrap relative py-12 md:py-16">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-[11px] font-medium tracking-[0.02em] text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-slate-300">/</span>}
                  {c.href ? <Link href={c.href} className="hover:text-[#0079ac] transition-colors">{c.label}</Link> : <span className="text-[#001730]">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-3 text-[12px] font-medium tracking-[0.04em] text-[#0079ac]">{label}</p>
            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-[#001730] max-w-4xl">{title}</h1>
          </div>
          {sub && (
            <div className="lg:col-span-4">
              <p className="text-[15px] leading-relaxed text-slate-600 max-w-md lg:pl-2">{sub}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
