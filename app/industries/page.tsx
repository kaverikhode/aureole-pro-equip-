import type { Metadata } from "next";
import * as Icons from "lucide-react";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { INDUSTRIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "Aureole Process Equipment serves pharmaceutical, chemical, oil & gas, steel, construction, textile industries and research institutes.",
};

export default function Industries() {
  return (
    <>
      <PageHead title="Industries We Serve" sub="Manufactured according to the needs of diverse industries." crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section className="py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-12">
            <p className="eyebrow">Our Reach</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Solutions Across <span className="gt">Industries</span></h2>
            <p className="mt-4 text-slate-600">We provide a range of products for Pharmaceutical, Chemical, Oil &amp; Gas, Marine, Construction, Textile industries and Research Institutes with benchmark quality at home and abroad.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[ind.icon] || Icons.Factory;
              return (
                <Reveal key={ind.name}>
                  <div className="h-full rounded-md border bg-white p-7 shadow-sm hover:shadow-card transition g-top">
                    <div className="g-ico mb-4"><Icon className="h-5 w-5" aria-hidden /></div>
                    <h3 className="font-heading text-xl font-bold text-brand-dark">{ind.name}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{ind.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <CTA title="Serving Your Industry?" sub="Share your application requirements and we’ll recommend the right process equipment solution." />
    </>
  );
}
