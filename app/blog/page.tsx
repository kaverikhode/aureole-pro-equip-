import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
export const metadata: Metadata = { title: "News & Insights", description: "Company news from Aureole Process Equipment." };
export default function Blog() {
  return (
    <>
      <PageHead title="News & Insights" sub="Company updates and announcements." crumbs={[{ label: "Home", href: "/" }, { label: "News" }]} />
      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap">
          <div className="rounded-2xl border border-slate-100 bg-[#F8FBFE] p-8 max-w-2xl">
            <p className="text-[13px] font-medium text-aureole-blue">Coming soon</p>
            <p className="mt-3 text-[15px] font-medium leading-relaxed text-slate-500">No articles have been published yet. Company news and insights will appear here.</p>
          </div>
        </div>
      </section>
    </>
  );
}
