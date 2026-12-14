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
      <PageHead title="Infrastructure & Capabilities" sub="The engineering and manufacturing foundation behind our equipment." crumbs={[{ label: "Home", href: "/" }, { label: "Infrastructure" }]} />
      <section className="py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Our Capabilities</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Built to <span className="gt">Deliver</span></h2>
            <p className="mt-5 text-slate-600 leading-relaxed">Aureole Process Equipment combines engineering know-how, manufacturing capability and a skilled team to produce dependable process equipment for pharmaceutical and industrial applications.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {ITEMS.map((it) => (
                <div key={it.title} className="flex gap-4">
                  <div className="g-ico shrink-0"><it.icon className="h-5 w-5" aria-hidden /></div>
                  <div>
                    <h3 className="font-heading font-bold text-brand-dark">{it.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Image src={ABOUT_IMAGE} alt="Aureole manufacturing infrastructure" width={700} height={520} className="rounded-md shadow-card w-full object-cover" />
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
