import Link from "next/link";

export default function PageHead({ title, sub, crumbs, label = "Aureole Process Equipment" }: { title: string; sub?: string; crumbs?: { label: string; href?: string }[]; label?: string }) {
  return (
    <div className="relative overflow-hidden bg-[#f3f6f8] border-b border-slate-200">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="absolute right-0 top-0 h-full w-[28%] bg-brand-dark/[0.03] border-l border-slate-200/70 hidden md:block" aria-hidden />
      <div className="wrap relative py-12 md:py-16">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6 text-[12px] text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden className="text-slate-300">/</span>}
                  {c.href ? <Link href={c.href} className="hover:text-brand transition-colors">{c.label}</Link> : <span className="text-slate-700 font-medium">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-4">{label}</p>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-brand-dark md:text-5xl max-w-4xl">{title}</h1>
          </div>
          {sub && (
            <div className="lg:col-span-4 lg:border-l lg:border-slate-300 lg:pl-8">
              <p className="text-[15px] leading-7 text-slate-600 max-w-md">{sub}</p>
            </div>
          )}
        </div>
      </div>
      <div className="h-[3px] w-full bg-brand-dark">
        <div className="h-full w-28 bg-brand-light" />
      </div>
    </div>
  );
}
