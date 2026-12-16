import type { Metadata } from "next";
import { Settings2, Wrench, Cpu, Users } from "lucide-react";
import Image from "next/image";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { ABOUT_IMAGE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Infrastructure & Capabilities",
  description: "Design, engineering, production and technical capabilities at Aureole Process Equipment, Nashik.",
};

const ITEMS = [
  { icon: Settings2, title: "Design & Engineering", text: "Our engineering team designs equipment to meet application requirements, with a focus on performance, safety and reliability." },
  { icon: Wrench, title: "Production & Technical Capability", text: "Manufacturing capability supported by skilled technicians to deliver robust autoclaves, sterilizers and process equipment." },
  { icon: Cpu, title: "Modern Manufacturing Practices", text: "Structured manufacturing processes and attention to detail ensure consistent build quality across every unit." },
  { icon: Users, title: "Experienced Team", text: "A blend of seasoned consultants, subject matter experts and dynamic engineers bringing experience and innovation together." },
];

export default function Infrastructure() {
  return (
    <>
      <PageHead title="Infrastructure & Capabilities" sub="The engineering, manufacturing and team capability behind every Aureole unit." crumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }]} />
      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Our Capabilities</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Built to <span className="gt">deliver.</span></h2>
            <p className="mt-6 text-[15px] font-medium leading-relaxed text-slate-500 max-w-xl">Aureole Process Equipment combines engineering know-how, manufacturing capability and a skilled team to produce dependable process equipment for pharmaceutical and industrial applications.</p>
            <div className="mt-8 space-y-0 border-t border-slate-100">
              {ITEMS.map((it, i) => (
                <div key={it.title} className="flex gap-5 py-6 border-b border-slate-100">
                  <div className="g-ico shrink-0"><it.icon className="h-5 w-5" aria-hidden /></div>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-black font-heading tracking-[0.16em] text-aureole-blue">0{i + 1}</span>
                      <h3 className="font-heading text-xl font-black tracking-tight text-aureole-slate">{it.title}</h3>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-500">{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="frame-slant">
              <div className="frame-media img-frame aspect-[4/5] border border-slate-100">
                <Image src={ABOUT_IMAGE} alt="Aureole manufacturing infrastructure" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-slate-100 border border-t-0 border-slate-100">
              <div className="bg-white px-5 py-5"><p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">Location</p><p className="mt-1 text-[14px] font-bold text-aureole-slate">Malegaon MIDC, Nashik</p></div>
              <div className="bg-white px-5 py-5"><p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">Focus</p><p className="mt-1 text-[14px] font-bold text-aureole-slate">Pharma & industrial equipment</p></div>
            </div>
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
