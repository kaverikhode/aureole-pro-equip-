import type { Metadata } from "next";
import Image from "next/image";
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
      <PageHead title="Industries We Serve" sub="Equipment manufactured for the operating realities of different sectors — from clean pharma environments to heavy industrial use." crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap">
          <Reveal className="max-w-3xl mb-10">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Applications</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Solutions across <span className="gt">industries.</span></h2>
            <p className="mt-5 text-[15px] font-medium leading-relaxed text-slate-500">We supply process and sterilization equipment to pharmaceutical, chemical, oil &amp; gas, marine, construction, textile and research environments in India and abroad.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.03}>
                <article className="group card g-top overflow-hidden bg-white h-full">
                  <div className="img-frame aspect-[4/3]">
                    <Image src={ind.image} alt={ind.name} fill className="object-cover transition duration-500 group-hover:scale-[1.02]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-aureole-slate/55 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[9px] font-black tracking-[0.16em] text-aureole-slate">0{i + 1}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-black tracking-tight text-aureole-slate">{ind.name}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{ind.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Serving your industry?" sub="Share your application requirements and we’ll recommend the right process equipment solution." />
    </>
  );
}
