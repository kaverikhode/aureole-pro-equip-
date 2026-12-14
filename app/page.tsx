import Link from "next/link";
import Image from "next/image";
import * as Icons from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import ProductCard from "@/components/ProductCard";
import CTA from "@/components/CTA";
import { ABOUT_IMAGE, CAPABILITIES, CLIENTS, DIRECTOR_IMAGE, HERO_SLIDES, INDUSTRIES, PRODUCTS, STATS } from "@/lib/data";

const WHY = ["Industry experience", "Engineering expertise", "Quality-focused manufacturing", "Customer-centric approach", "Customized engineering solutions"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-dark text-white min-h-[78vh] flex items-center">
        <Image src={HERO_SLIDES[0]} alt="Aureole process equipment manufacturing" fill priority className="object-cover opacity-30" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/90 to-brand-dark/30" />
        <div className="absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full border-[70px] border-brand-light/15" aria-hidden />
        <div className="wrap relative py-20">
          <Reveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="slant-mark" aria-hidden />
              <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-light">Manufacturer &amp; Supplier in India</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="max-w-4xl font-heading text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Engineering Excellence for <span className="gt">Pharmaceutical &amp; Industrial</span> Processing
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-lg text-slate-200 leading-relaxed">
              Delivering advanced process equipment and innovative engineering solutions designed to meet the evolving demands of pharmaceutical, biotechnology, healthcare and industrial applications.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-4">
            <Link href="/products" className="btn-g">Explore Our Products <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <Link href="/contact" className="btn-g-o !border-white/50 !text-white">Request a Quote</Link>
          </Reveal>
          <Reveal delay={0.4} className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4 max-w-3xl">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-heading text-3xl font-extrabold text-white"><Counter to={s.n} /></div>
                <div className="mt-1 text-xs uppercase tracking-wider text-slate-300">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Capabilities bar */}
      <section className="bg-white border-b">
        <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c, i) => (
            <Link key={c.title} href={c.href} className={`group flex items-start gap-4 p-6 hover:bg-brand-pale/50 transition ${i !== 0 ? "lg:border-l border-t sm:border-t-0" : ""}`}>
              <span className="g-ico mt-0.5"><Icons.Settings2 className="h-5 w-5" aria-hidden /></span>
              <div>
                <h3 className="font-heading text-sm font-bold text-brand-dark leading-snug">{c.title}</h3>
                <p className="mt-1 text-xs text-slate-500">Learn more</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-md" style={{ background: "linear-gradient(135deg,#01c2fb22,#1d69b022)" }} aria-hidden />
              <Image src={ABOUT_IMAGE} alt="Aureole manufacturing facility and process equipment" width={700} height={520} className="relative rounded-md object-cover shadow-card w-full" />
              <div className="absolute -bottom-6 -right-4 bg-brand-dark text-white p-5 rounded-md shadow-lg hidden sm:block">
                <div className="font-heading text-3xl font-extrabold text-brand-light">27+</div>
                <div className="text-xs uppercase tracking-wider text-slate-200">Years of Experience</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">About Us</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark md:text-4xl">Engineering Innovation. <span className="gt">Delivering Excellence.</span></h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              At Aureole Process Equipment we believe in the power of inspiration. Our name “Aureole” draws inspiration from the radiant halo or aura often associated with revered figures in Spirituality. “Aureole” represents our unwavering commitment to excellence and distinction.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We are a multi disciplinary organization with domain knowledge in the form of seasoned consultants, subject matter experts, and young, dynamic and passionate individuals. This blend of experience and novelty enables us to serve the Pharmaceutical, Chemical, Oil &amp; Gas, Marine, Construction, Textile industries and Research Institutes at home and abroad.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHY.slice(0, 4).map((w) => (
                <li key={w} className="flex items-start gap-2 text-sm font-semibold text-brand-dark"><CheckCircle2 className="h-5 w-5 shrink-0 text-brand" aria-hidden />{w}</li>
              ))}
            </ul>
            <Link href="/about" className="btn-g mt-8">Learn More About Us <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
        </div>
      </section>

      {/* Products */}
      <section className="bg-alt py-20 g-top">
        <div className="wrap">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <p className="eyebrow">Our Products</p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark md:text-4xl">Manufacturer &amp; Supplier of <span className="gt">Automatic Autoclaves</span></h2>
              <p className="mt-3 text-slate-600 max-w-2xl">Reliable sterilization and process equipment built for pharmaceutical, biotech, healthcare and industrial applications.</p>
            </div>
            <Link href="/products" className="btn-g-o shrink-0">View All Products</Link>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((p) => <Reveal key={p.slug}><ProductCard p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20">
        <div className="wrap">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="eyebrow">Industries We Serve</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark md:text-4xl">Manufactured According to <span className="gt">Industries</span></h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => {
              const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[ind.icon] || Icons.Factory;
              return (
                <Reveal key={ind.name}>
                  <div className="group flex items-start gap-4 rounded-md border border-slate-200 bg-white p-6 transition hover:shadow-card hover:border-brand/30">
                    <div className="g-ico"><Icon className="h-5 w-5" aria-hidden /></div>
                    <div>
                      <h3 className="font-heading font-bold text-brand-dark">{ind.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">{ind.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Director */}
      <section className="bg-alt py-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <p className="eyebrow">Director’s Desk</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark md:text-4xl">Dr. Kiran Badgujar</h2>
            <p className="mt-1 font-semibold text-brand">Director</p>
            <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
              <p>It is with great pride and enthusiasm that I address you from the Director’s Desk at Aureole Process. Our journey, which began as a visionary dream, has evolved into a thriving reality, radiating the aura of innovation and excellence.</p>
              <p>Over my 27+ years of work experience, I have witnessed the transformative power of innovation and the importance of integrity and reliability in our industry. These principles have been at the heart of our company’s growth and success. We have not only met but exceeded industry standards, setting new benchmarks in quality and service that illuminate our path.</p>
            </div>
            <Link href="/about" className="btn-g mt-8">Read More <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -right-4 -bottom-4 h-full w-full rounded-md border-2 border-brand/20" aria-hidden />
              <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director of Aureole Process Equipment" width={520} height={640} className="relative rounded-md object-cover shadow-card w-full" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clients */}
      <section className="py-16 bg-white">
        <div className="wrap">
          <Reveal className="text-center mb-10">
            <p className="eyebrow">Our Clients</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-dark md:text-3xl">Trusted by Leading Organizations</h2>
          </Reveal>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 items-center">
            {CLIENTS.map((src, i) => (
              <div key={i} className="flex items-center justify-center rounded border border-slate-100 bg-white p-3 grayscale hover:grayscale-0 transition">
                <Image src={src} alt={`Client ${i + 1}`} width={120} height={70} className="h-12 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
