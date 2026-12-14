import type { Metadata } from "next";
import { ShieldCheck, TestTube2, BadgeCheck, ClipboardCheck } from "lucide-react";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Quality & Testing",
  description: "Quality assurance and testing practices at Aureole Process Equipment for reliable autoclaves and sterilization equipment.",
};

const POINTS = [
  { icon: ShieldCheck, title: "Quality Assurance", text: "Quality is built into every stage — from design and material selection to manufacturing and final inspection." },
  { icon: TestTube2, title: "Testing Process", text: "Each equipment is tested to verify performance, safety and reliability before it reaches the customer." },
  { icon: ClipboardCheck, title: "Process Control", text: "Structured manufacturing and inspection practices help maintain consistency and meet application requirements." },
  { icon: BadgeCheck, title: "Commitment to Standards", text: "We design and manufacture equipment with a focus on meeting applicable industry and customer specifications, including cGMP-oriented requirements where applicable." },
];

export default function Quality() {
  return (
    <>
      <PageHead title="Quality & Testing" sub="Our commitment to quality, integrity and reliable performance." crumbs={[{ label: "Home", href: "/" }, { label: "Quality" }]} />
      <section className="py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-12">
            <p className="eyebrow">Quality First</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Built with Care. <span className="gt">Tested for Trust.</span></h2>
            <p className="mt-4 text-slate-600 leading-relaxed">At Aureole Process Equipment, quality is not a step — it is a commitment. We focus on delivering equipment that performs reliably in demanding pharmaceutical and industrial environments.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {POINTS.map((p) => (
              <Reveal key={p.title}>
                <div className="flex gap-5 rounded-md border bg-white p-7 shadow-sm h-full">
                  <div className="g-ico shrink-0"><p.icon className="h-5 w-5" aria-hidden /></div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-brand-dark">{p.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Need Quality You Can Trust?" sub="Talk to our team about your equipment requirements and application." />
    </>
  );
}
