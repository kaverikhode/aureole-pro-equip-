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
      <PageHead title="About Us" sub="Quality, integrity and innovation in every piece of equipment we build." crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Image src={ABOUT_IMAGE} alt="Aureole Process Equipment facility" width={700} height={520} className="rounded-md shadow-card w-full object-cover" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Company Overview</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark md:text-4xl">A Name That Stands for <span className="gt">Excellence</span></h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              At Aureole Process Equipment we believe in the power of inspiration. Our name “Aureole” draws inspiration from the radiant halo or aura often associated with revered figures in Spirituality. “Aureole” represents our unwavering commitment to excellence and distinction. Just as the halo symbolizes the sacred and divine, our name embodies our commitment to upholding the highest standards of quality, integrity and innovation.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We are a multi disciplinary organization with the domain knowledge hub in the form of seasoned consultants, subject matter experts, young, dynamic, aggressive and passionate individuals. This perfect blend of experience and novelty led us to provide a range of products in Pharmaceutical Industry, Chemical Industry, Oil &amp; Gas Industry, Marine Industry, Construction Industry, Textile Industry and Research Institutes with amazing benchmark at home and abroad.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-alt py-16">
        <div className="wrap grid gap-6 md:grid-cols-3">
          {[
            { icon: Eye, title: "Our Vision", text: "To be recognized for excellence in process equipment, setting new benchmarks in quality and service across industries we serve." },
            { icon: Target, title: "Our Mission", text: "To deliver reliable, innovative engineering solutions that meet the evolving demands of pharmaceutical, biotechnology, healthcare and industrial applications." },
            { icon: Lightbulb, title: "Our Values", text: "Quality, integrity, innovation, engineering excellence and customer satisfaction guide every decision we make." },
          ].map((v) => (
            <Reveal key={v.title}>
              <div className="h-full rounded-md border bg-white p-7 shadow-sm g-top">
                <div className="g-ico mb-4"><v.icon className="h-5 w-5" aria-hidden /></div>
                <h3 className="font-heading text-xl font-bold text-brand-dark">{v.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <p className="eyebrow">Director’s Desk</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Dr. Kiran Badgujar</h2>
            <p className="mt-1 font-semibold text-brand">Director</p>
            <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
              <p>It is with great pride and enthusiasm that I address you from the Director’s Desk at Aureole Process. Our journey, which began as a visionary dream, has evolved into a thriving reality, radiating the aura of innovation and excellence.</p>
              <p>Over my 27+ years of work experience, I have witnessed the transformative power of innovation and the importance of integrity and reliability in our industry. These principles have been at the heart of our company’s growth and success. We have not only met but exceeded industry standards, setting new benchmarks in quality and service that illuminate our path.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director" width={520} height={640} className="rounded-md shadow-card w-full max-w-md mx-auto object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-dark py-14 text-white">
        <div className="wrap grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-heading text-4xl font-extrabold text-brand-light"><Counter to={s.n} /></div>
              <div className="mt-2 text-sm text-slate-200">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Built on Trust &amp; <span className="gt">Performance</span></h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_LIST.map((w) => (
              <Reveal key={w}>
                <div className="flex items-center gap-3 rounded-md border bg-white p-5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden />
                  <span className="font-semibold text-brand-dark">{w}</span>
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
