import Link from "next/link";

export default function PageHead({ title, sub, crumbs, label = "Aureole Process Equipment" }: { title: string; sub?: string; crumbs?: { label: string; href?: string }[]; label?: string }) {
  return (
    <div className="relative overflow-hidden bg-white border-b border-slate-100">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(#0079ac 1px, transparent 1px)", backgroundSize: "34px 34px" }} aria-hidden />
      <div className="wrap relative py-14 md:py-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8 text-[10px] font-black font-heading uppercase tracking-[0.18em] text-slate-400">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-slate-300">/</span>}
                  {c.href ? <Link href={c.href} className="hover:text-aureole-cyan transition-colors">{c.label}</Link> : <span className="text-aureole-slate">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6"><span className="slant-mark" aria-hidden /><p className="eyebrow">{label}</p></div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-[950] uppercase tracking-tighter leading-[0.92] text-aureole-slate max-w-5xl">{title}</h1>
          </div>
          {sub && (
            <div className="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8">
              <p className="text-[15px] font-medium leading-relaxed text-slate-500 max-w-md">{sub}</p>
            </div>
          )}
        </div>
      </div>
      <div className="h-[3px] w-full bg-aureole-slate"><div className="h-full w-28 bg-brand-gradient" /></div>
    </div>
  );
}
