import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Eye, Target, Lightbulb } from "lucide-react";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { ABOUT_IMAGE, DIRECTOR_IMAGE, STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Aureole Process Equipment Pvt. Ltd., a manufacturer and supplier of autoclaves, sterilizers and process equipment in Nashik, India.",
};

const WHY_LIST = ["Industry experience", "Engineering expertise", "Quality-focused manufacturing", "Customer-centric approach", "Customized engineering solutions", "Integrity and reliability"];

export default function About() {
  return (
    <>
      <PageHead title="About Us" sub="A Nashik-based manufacturer building sterilization and process equipment with practical engineering and dependable workmanship." crumbs={[{ label: "Home", href: "/" }, { label: "About" }]} />

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-6">
            <div className="img-frame aspect-[4/3.5] border border-slate-200">
              <Image src={ABOUT_IMAGE} alt="Aureole Process Equipment facility" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:pt-2">
            <p className="eyebrow">Company overview</p>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-brand-dark leading-[1.1]">A name that stands for <span className="text-brand">excellence.</span></h2>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-600">
              <p>
                At Aureole Process Equipment we believe in the power of inspiration. Our name "Aureole" draws inspiration from the radiant halo or aura often associated with revered figures in spirituality. It represents our unwavering commitment to excellence and distinction.
              </p>
              <p>
                We are a multi-disciplinary organization with domain knowledge in the form of seasoned consultants, subject matter experts, and young, dynamic and passionate individuals. This blend of experience and novelty enables us to serve Pharmaceutical, Chemical, Oil &amp; Gas, Marine, Construction, Textile industries and Research Institutes at home and abroad.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-px bg-slate-200 border border-slate-200">
              {STATS.map((s) => (
                <div key={s.label} className="bg-white px-5 py-5">
                  <div className="font-heading text-3xl font-extrabold text-brand-dark tabular-nums"><Counter to={s.n} /></div>
                  <div className="mt-1 text-[11px] uppercase tracking-[.14em] text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-alt border-y border-slate-200 py-16">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-10">
            <p className="eyebrow">What guides us</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-brand-dark">Principles behind the work.</h2>
          </Reveal>
          <div className="grid gap-px bg-slate-200 border border-slate-200 md:grid-cols-3">
            {[
              { icon: Eye, title: "Our Vision", text: "To be recognized for excellence in process equipment, setting new benchmarks in quality and service across industries we serve." },
              { icon: Target, title: "Our Mission", text: "To deliver reliable, innovative engineering solutions that meet the evolving demands of pharmaceutical, biotechnology, healthcare and industrial applications." },
              { icon: Lightbulb, title: "Our Values", text: "Quality, integrity, innovation, engineering excellence and customer satisfaction guide every decision we make." },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.04}>
                <div className="h-full bg-white p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="g-ico"><v.icon className="h-5 w-5" aria-hidden /></div>
                    <span className="section-no">0{i + 1}</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-dark">{v.title}</h3>
                  <p className="mt-3 text-[14px] leading-7 text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <p className="eyebrow">Director's desk</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-brand-dark">Dr. Kiran Badgujar</h2>
            <p className="mt-1 text-[14px] font-semibold text-brand">Director</p>
            <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-600">
              <p>It is with great pride and enthusiasm that I address you from the Director's Desk at Aureole Process. Our journey, which began as a visionary dream, has evolved into a thriving reality, radiating the aura of innovation and excellence.</p>
              <p>Over my 27+ years of work experience, I have witnessed the transformative power of innovation and the importance of integrity and reliability in our industry. These principles have been at the heart of our company's growth and success. We have not only met but exceeded industry standards, setting new benchmarks in quality and service that illuminate our path.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 order-1 lg:order-2">
            <div className="img-frame aspect-[4/4.5] max-w-lg ml-auto border border-slate-200">
              <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 45vw" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-slate-200">
        <div className="wrap">
          <Reveal className="max-w-2xl mb-10">
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-brand-dark">Built on trust and performance.</h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LIST.map((w, i) => (
              <Reveal key={w} delay={i * 0.03}>
                <div className="flex items-center gap-4 border border-slate-200 bg-[#fbfcfd] px-5 py-4">
                  <span className="text-[11px] font-bold tabular-nums text-brand">0{i + 1}</span>
                  <span className="text-[14px] font-semibold text-brand-dark">{w}</span>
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
