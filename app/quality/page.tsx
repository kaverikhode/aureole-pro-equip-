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
      <PageHead title="Quality & Testing" sub="Quality is not a final step — it is built into design, manufacturing, inspection and testing." crumbs={[{ label: "Home", href: "/" }, { label: "Quality" }]} />
      <section className="py-16 lg:py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-10">
            <p className="eyebrow">Quality first</p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark">Built with care. Tested for trust.</h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">At Aureole Process Equipment, we focus on delivering equipment that performs reliably in demanding pharmaceutical and industrial environments.</p>
          </Reveal>
          <div className="grid gap-px bg-slate-200 border border-slate-200 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.03}>
                <div className="bg-white p-7 sm:p-8 h-full">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="g-ico"><p.icon className="h-5 w-5" aria-hidden /></div>
                    <span className="section-no">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-dark">{p.title}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-slate-600">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA title="Need quality you can trust?" sub="Talk to our team about your equipment requirements and application." />
    </>
  );
}
