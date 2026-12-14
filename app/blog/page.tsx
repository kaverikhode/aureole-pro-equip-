import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
export const metadata: Metadata = { title: "News & Insights", description: "Company news from Aureole Process Equipment." };
export default function Blog() {
  return (
    <>
      <PageHead title="News & Insights" sub="Company updates and announcements." crumbs={[{ label: "Home", href: "/" }, { label: "News" }]} />
      <section className="py-16">
        <div className="wrap">
          <div className="border border-slate-200 bg-white p-8 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[.18em] text-slate-500">Coming soon</p>
            <p className="mt-3 text-[15px] leading-7 text-slate-600">No articles have been published yet. Company news and insights will appear here.</p>
          </div>
        </div>
      </section>
    </>
  );
}
