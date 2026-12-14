import Link from "next/link";

export default function PageHead({ title, sub, crumbs }: { title: string; sub?: string; crumbs?: { label: string; href?: string }[] }) {
  return (
    <div className="relative overflow-hidden bg-brand-dark text-white">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #01c2fb 0, transparent 40%), radial-gradient(circle at 80% 20%, #1d69b0 0, transparent 35%)" }} />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-brand/30 to-transparent" aria-hidden />
      <div className="wrap relative py-14 md:py-20">
        <div className="flex items-center gap-3 mb-4">
          <span className="slant-mark" aria-hidden />
          <p className="text-xs font-bold uppercase tracking-[.18em] text-brand-light">Aureole Process Equipment</p>
        </div>
        <h1 className="font-heading text-3xl font-extrabold text-white md:text-5xl max-w-4xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-slate-200 text-base md:text-lg">{sub}</p>}
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mt-6 text-sm text-slate-300">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {c.href ? <Link href={c.href} className="hover:text-white underline-offset-4 hover:underline">{c.label}</Link> : <span className="text-white">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>
      <div className="h-1 w-full" style={{ background: "linear-gradient(90deg,#01c2fb,#1d69b0)" }} />
    </div>
  );
}
