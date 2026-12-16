import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Eye, Target, Lightbulb } from "lucide-react";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { ABOUT_IMAGE, DIRECTOR_IMAGE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Aureole Process Equipment Pvt. Ltd., a manufacturer and supplier of autoclaves, sterilizers and process equipment in Nashik, India.",
};

const WHY_LIST = ["Industry experience", "Engineering expertise", "Quality-focused manufacturing", "Customer-centric approach", "Customized engineering solutions", "Integrity and reliability"];

export default function About() {
  return (
    <>
      <PageHead title="About Us" sub="A Nashik-based manufacturer building sterilization and process equipment with practical engineering and dependable workmanship." crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-6">
            <div className="frame-slant">
              <div className="frame-media img-frame aspect-[4/3.5] border border-slate-100">
                <Image src={ABOUT_IMAGE} alt="Aureole Process Equipment facility" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:pt-4">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Company Overview</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">A name that stands for <span className="gt">excellence.</span></h2>
            <div className="mt-7 g-left pl-6 space-y-4 text-[15px] font-medium leading-relaxed text-slate-500">
              <p>
                At Aureole Process Equipment we believe in the power of inspiration. Our name "Aureole" draws inspiration from the radiant halo or aura often associated with revered figures in spirituality. It represents our unwavering commitment to excellence and distinction.
              </p>
              <p>
                We are a multi-disciplinary organization with domain knowledge in the form of seasoned consultants, subject matter experts, and young, dynamic and passionate individuals. This blend of experience and novelty enables us to serve Pharmaceutical, Chemical, Oil &amp; Gas, Marine, Construction, Textile industries and Research Institutes at home and abroad.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-aureole-soft border-y border-slate-100 py-16 lg:py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-10">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">What Guides Us</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Principles behind the <span className="gt">work.</span></h2>
          </Reveal>
          <div className="grid gap-px bg-slate-100 border border-slate-100 md:grid-cols-3">
            {[
              { icon: Eye, title: "Our Vision", text: "To be recognized for excellence in process equipment, setting new benchmarks in quality and service across industries we serve." },
              { icon: Target, title: "Our Mission", text: "To deliver reliable, innovative engineering solutions that meet the evolving demands of pharmaceutical, biotechnology, healthcare and industrial applications." },
              { icon: Lightbulb, title: "Our Values", text: "Quality, integrity, innovation, engineering excellence and customer satisfaction guide every decision we make." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.04}>
                <div className="h-full bg-white p-8 g-top">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="g-ico"><v.icon className="h-5 w-5" aria-hidden /></div>
                    <span className="text-[10px] font-black font-heading tracking-[0.2em] text-aureole-blue">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-black tracking-tight text-aureole-slate">{v.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-500">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Director's Desk</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Dr. Kiran Badgujar</h2>
            <p className="mt-2 text-[10px] font-black font-heading uppercase tracking-[0.2em] text-aureole-blue">Director</p>
            <div className="mt-7 g-left pl-6 space-y-4 text-[15px] font-medium leading-relaxed text-slate-500">
              <p>It is with great pride and enthusiasm that I address you from the Director's Desk at Aureole Process. Our journey, which began as a visionary dream, has evolved into a thriving reality, radiating the aura of innovation and excellence.</p>
              <p>Over my 27+ years of work experience, I have witnessed the transformative power of innovation and the importance of integrity and reliability in our industry. These principles have been at the heart of our company's growth and success. We have not only met but exceeded industry standards, setting new benchmarks in quality and service that illuminate our path.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2">
            <div className="frame-slant max-w-lg ml-auto">
              <div className="frame-media img-frame aspect-[4/4.8] border border-slate-100 bg-slate-50">
                <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 45vw" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-aureole-soft border-t border-slate-100">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-10">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Why Choose Us</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Built on trust and <span className="gt">performance.</span></h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LIST.map((w, i) => (
              <Reveal key={w} delay={i * 0.03}>
                <div className="flex items-center gap-4 border border-slate-100 bg-white px-6 py-5">
                  <span className="text-[10px] font-black font-heading tracking-[0.16em] text-aureole-blue">0{i + 1}</span>
                  <span className="text-[14px] font-bold tracking-tight text-aureole-slate">{w}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
