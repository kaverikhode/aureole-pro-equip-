import Link from "next/link";

export default function PageHead({ title, sub, crumbs, label = "Aureole Process Equipment" }: { title: string; sub?: string; crumbs?: { label: string; href?: string }[]; label?: string }) {
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#F5FAFE_0%,#ffffff_100%)]">
            <div className="absolute -top-32 right-[-5%] h-80 w-80 rounded-full bg-[#0079ac]/[0.06] blur-3xl" aria-hidden />
      <div className="wrap relative py-14 md:py-20">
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
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.04] tracking-[-0.035em] text-[#001730] max-w-4xl">{title}</h1>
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
