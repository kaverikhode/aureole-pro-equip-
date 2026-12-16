"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, MapPin, Phone, ShieldCheck, Wrench, BadgeCheck } from "lucide-react";
import Reveal, { RevealItem, RevealStagger } from "@/components/Reveal";
import CTA from "@/components/CTA";
import { ABOUT_IMAGE, CAPABILITIES, CLIENTS, DIRECTOR_IMAGE, INDUSTRIES, PRODUCTS, SITE } from "@/lib/data";

const WHY = ["Industry experience", "Engineering expertise", "Quality-focused manufacturing", "Customer-centric approach", "Customized engineering solutions"];

/* Hero trust/stats strip - edit values here */
const STATS = [
  { icon: Clock, value: "15+ Years", label: "Industry Experience" },
  { icon: Wrench, value: "500+", label: "Installations" },
  { icon: ShieldCheck, value: "GMP", label: "Compliant Systems" },
  { icon: BadgeCheck, value: "Pan-India", label: "Delivery & Support" },
];

export default function Home() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <>
      {/* HERO: reduced height, single image, no repeated company-name label */}
      <section ref={heroRef} className="relative overflow-hidden bg-[linear-gradient(180deg,#f5fbff_0%,#ffffff_60%,#ffffff_100%)]">
        {/* Subtle engineering grid background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden style={{ backgroundImage: "linear-gradient(rgba(0,23,48,.028) 1px, transparent 1px), linear-gradient(90deg, rgba(0,23,48,.028) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#00b7f1]/10 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute top-1/3 right-[42%] h-40 w-40 rounded-full bg-[#00b7f1]/[0.07] blur-2xl" aria-hidden />

        <div className="wrap relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[min(78vh,700px)] py-10 lg:py-12">
            {/* Left: copy */}
            <div className="lg:col-span-6 xl:col-span-6 max-w-2xl">
              <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="inline-flex items-center gap-3 text-[10px] font-black font-heading uppercase tracking-[0.26em] text-[#0079ac] mb-6">
                <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#00b7f1] to-[#1d69b0]" />
                Precision Process Equipment
              </motion.p>

              <motion.h1 initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }} className="font-heading font-[900] uppercase tracking-tighter text-[#001730] max-w-[760px]" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", lineHeight: 0.95 }}>
                Engineering the future of{" "}
                <span className="bg-gradient-to-r from-[#00b7f1] to-[#1d69b0] bg-clip-text text-transparent">pharma processing.</span>
              </motion.h1>

              <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }} className="mt-6 max-w-xl text-[15px] sm:text-base font-medium leading-relaxed text-slate-500">
                Reliable autoclaves, sterilizers, and process systems built for demanding pharmaceutical and industrial environments.
              </motion.p>

              <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }} className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/products" className="group inline-flex items-center gap-3 rounded-lg px-7 py-3.5 text-[10px] font-black font-heading uppercase tracking-[0.2em] text-white bg-gradient-to-r from-[#00b7f1] to-[#1d69b0] shadow-[0_10px_24px_-10px_rgba(29,105,176,.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_rgba(29,105,176,.75)]">
                  Explore Products <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
                <Link href="/contact" className="group inline-flex items-center gap-3 rounded-lg px-7 py-3.5 text-[10px] font-black font-heading uppercase tracking-[0.2em] text-[#001730] border border-slate-300 bg-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00b7f1] hover:text-[#0079ac] hover:shadow-[0_10px_24px_-14px_rgba(0,183,241,.35)]">
                  Get a Quote <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </Link>
              </motion.div>

              <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.32 }} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-bold font-heading uppercase tracking-[0.18em] text-slate-400">
                <span className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-[#00a6d6]" aria-hidden />Nashik, Maharashtra</span>
                <span className="inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-[#00a6d6]" aria-hidden /><a href={SITE.phoneHref} className="hover:text-[#0079ac] transition-colors">{SITE.phone}</a></span>
              </motion.div>
            </div>

            {/* Right: SINGLE hero image (no duplicate, no repeat) */}
            <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-6 xl:col-span-6 relative">
              <div className="relative mx-auto max-w-[620px] lg:ml-auto lg:mr-0">
                {/* Decorative accent behind image (shape only, not a photo) */}
                <div className="absolute -right-4 -bottom-4 sm:-right-6 sm:-bottom-6 w-[72%] h-[72%] rounded-3xl bg-gradient-to-br from-[#00b7f1]/22 to-[#1d69b0]/10" aria-hidden />
                <div className="absolute -left-3 top-8 h-24 w-24 rounded-2xl border border-[#00b7f1]/20" aria-hidden />
                <div className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,23,48,.35)] border border-white/70 bg-slate-100 aspect-[5/4] lg:aspect-[4/4.3] max-h-[520px]">
                  <motion.div style={reduce ? undefined : { y: mediaY }} className="absolute inset-[-6%]">
                    <Image src={ABOUT_IMAGE} alt="Aureole Process Equipment manufacturing facility" fill priority className="object-cover object-center" sizes="(max-width: 1024px) 100vw, 50vw" />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001730]/18 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Compact stats/trust strip */}
        <div className="relative border-y border-slate-200/70 bg-white/75 backdrop-blur-sm">
          <div className="wrap py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-4 lg:px-6 first:lg:pl-0">
                  <span className="inline-grid place-items-center h-10 w-10 rounded-xl bg-[#00b7f1]/10 text-[#0079ac] shrink-0">
                    <s.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="font-heading text-lg font-black tracking-tight text-[#001730] leading-none">{s.value}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Capabilities</p></div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">From design to <span className="gt">delivery.</span></h2>
            </div>
            <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-500">Practical engineering backed by manufacturing, quality control and testing.</p>
          </Reveal>
          <RevealStagger className="grid gap-px bg-slate-100 border border-slate-100 sm:grid-cols-2 xl:grid-cols-4">
            {CAPABILITIES.map((c, i) => (
              <RevealItem key={c.title}>
                <Link href={c.href} className="group block h-full bg-white p-7 hover:bg-aureole-soft transition-all duration-300">
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="text-[10px] font-black font-heading tracking-[0.2em] text-aureole-blue">0{i + 1}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-aureole-cyan transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </div>
                  <h3 className="font-heading text-xl font-black tracking-tight text-aureole-slate group-hover:text-aureole-blue transition-colors duration-300">{c.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-500">{c.text}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-aureole-soft border-y border-slate-100">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Core Catalog</p></div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Equipment built for <span className="gt">real process.</span></h2>
              <p className="mt-5 max-w-2xl text-[15px] font-medium leading-relaxed text-slate-500">From sterilization to clean utilities, each unit is configured around the process requirement.</p>
            </div>
            <Link href="/products" className="btn-g-o w-fit shrink-0">View All Products</Link>
          </Reveal>

          <div className="grid gap-6 xl:grid-cols-12">
            <Reveal className="xl:col-span-7">
              <article className="card g-top h-full grid md:grid-cols-2 bg-white">
                <Link href={`/products/${featured.slug}`} className="img-frame min-h-[320px] border-b md:border-b-0 md:border-r border-slate-100 block bg-aureole-surface">
                  <Image src={featured.image} alt={featured.name} fill className="object-contain p-8" sizes="(max-width: 768px) 100vw, 35vw" />
                  <span className="absolute left-4 top-4 z-10 bg-white border border-slate-100 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] text-aureole-blue">{featured.category}</span>
                </Link>
                <div className="p-8 flex flex-col">
                  <p className="text-[10px] font-black font-heading uppercase tracking-[0.25em] text-aureole-blue">Featured Equipment</p>
                  <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-black tracking-tight text-aureole-slate leading-tight">{featured.name}</h3>
                  <p className="mt-4 text-[14px] leading-relaxed text-slate-500 flex-1">{featured.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {featured.applications.map((a) => (
                      <li key={a} className="flex items-center gap-3 text-[13px] font-medium text-slate-600"><span className="h-1.5 w-1.5 bg-aureole-accent" aria-hidden />{a}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-5 items-center">
                    <Link href={`/products/${featured.slug}`} className="inline-flex items-center gap-2 text-[10px] font-black font-heading uppercase tracking-[0.18em] text-aureole-slate hover:text-aureole-cyan transition-colors">View Details <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                    <Link href={`/contact?product=${featured.slug}`} className="text-[10px] font-black font-heading uppercase tracking-[0.18em] text-slate-400 hover:text-aureole-slate transition-colors">Enquire</Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="xl:col-span-5">
              <div className="card g-top bg-white h-full">
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                  <p className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-slate-400">More Equipment</p>
                  <span className="text-[10px] font-bold text-aureole-blue">{PRODUCTS.length} products</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {rest.map((p, i) => (
                    <Link key={p.slug} href={`/products/${p.slug}`} className="group flex items-center gap-4 px-6 py-4 hover:bg-aureole-soft transition-colors">
                      <span className="text-[10px] font-black tabular-nums tracking-[0.12em] text-slate-300 w-5">0{i + 2}</span>
                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-[15px] font-bold tracking-tight text-aureole-slate group-hover:text-aureole-cyan transition-colors truncate">{p.name}</p>
                        <p className="mt-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-slate-400">{p.category}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-aureole-cyan shrink-0 transition-colors" aria-hidden />
                    </Link>
                  ))}
                </div>
                <div className="px-6 py-5 border-t border-slate-100">
                  <Link href="/products" className="inline-flex items-center gap-2 text-[10px] font-black font-heading uppercase tracking-[0.18em] text-aureole-slate hover:text-aureole-cyan transition-colors">Browse full catalog <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <div className="grid gap-12 xl:grid-cols-12 items-start">
            <Reveal className="xl:col-span-5">
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">About Aureole</p></div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">
                Practical engineering.
                <span className="block text-slate-400">Built for site.</span>
              </h2>
              <div className="mt-7 g-left pl-6">
                <p className="text-[15px] font-medium leading-relaxed text-slate-500 max-w-lg">
                  Aureole Process Equipment manufactures autoclaves, sterilizers and process systems for pharmaceutical, biotech, healthcare and industrial use. We combine experienced engineering with hands-on manufacturing to deliver equipment that fits real operating conditions.
                </p>
              </div>
              <div className="mt-8 space-y-3">
                {WHY.map((w) => (
                  <div key={w} className="flex items-start gap-3 text-[14px] font-medium text-slate-600">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-aureole-blue" aria-hidden />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-g mt-9">More About Company <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>

            <Reveal delay={0.08} className="xl:col-span-7">
              <div className="frame-slant">
                <div className="frame-media img-frame aspect-[16/10] border border-slate-100">
                  <Image src={ABOUT_IMAGE} alt="Aureole manufacturing facility and process equipment" fill className="object-cover" sizes="(max-width: 1280px) 100vw, 58vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-aureole-slate/50 via-transparent to-transparent" />
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-px bg-slate-100 border border-slate-100">
                <div className="bg-white px-6 py-5">
                  <p className="font-heading text-3xl font-black tracking-tighter text-aureole-slate">27<span className="gt">+</span></p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Years of experience</p>
                </div>
                <div className="bg-white px-6 py-5">
                  <p className="font-heading text-3xl font-black tracking-tighter text-aureole-slate">B2B<span className="gt">.</span></p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Pharma & industrial focus</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-aureole-soft border-y border-slate-100">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Industries Served</p></div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">One standard. <span className="gt">Many industries.</span></h2>
            </div>
            <p className="text-[15px] font-medium leading-relaxed text-slate-500 max-w-md">Equipment built for the operating realities of clean, regulated and heavy-duty environments.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.03}>
                <article className="group card g-top overflow-hidden bg-white h-full">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={ind.image} alt={ind.name} fill className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-aureole-slate/70 via-aureole-slate/10 to-transparent" />
                    <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-aureole-slate">0{i + 1}</span>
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

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4 mb-6"><span className="slant-mark" aria-hidden /><p className="eyebrow">Leadership</p></div>
              <div className="frame-slant max-w-sm">
                <div className="frame-media img-frame aspect-[4/4.8] border border-slate-100 bg-slate-50">
                  <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director of Aureole Process Equipment" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 30vw" />
                </div>
              </div>
              <div className="mt-5 max-w-sm border-t border-slate-100 pt-5">
                <p className="font-heading text-xl font-black tracking-tight text-aureole-slate">Dr. Kiran Badgujar</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-aureole-blue">Director</p>
              </div>
            </div>
            <div className="lg:col-span-8 lg:pt-8">
              <div className="g-left pl-8 sm:pl-10">
                <p className="font-heading text-2xl sm:text-3xl lg:text-4xl font-[950] uppercase tracking-tighter leading-[1.05] text-aureole-slate max-w-3xl">
                  A vision built on <span className="gt">quality, integrity</span> and engineering excellence.
                </p>
                <p className="mt-6 text-[15px] font-medium leading-relaxed text-slate-500 max-w-2xl">
                  Our journey began as a visionary dream and evolved into a thriving reality. With over 27 years of industry experience, we continue to focus on innovation, reliability and long-term trust with every piece of equipment we deliver.
                </p>
              </div>
              <div className="mt-10 grid sm:grid-cols-3 gap-px bg-slate-100 border border-slate-100 max-w-3xl">
                {[{ k: "Focus", v: "Quality & reliability" }, { k: "Approach", v: "Application-led engineering" }, { k: "Commitment", v: "Long-term customer trust" }].map((item) => (
                  <div key={item.k} className="bg-white px-6 py-5">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">{item.k}</p>
                    <p className="mt-2 text-[14px] font-bold text-aureole-slate leading-snug">{item.v}</p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-g-o mt-8">Read Full Story <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-aureole-soft border-y border-slate-100">
        <div className="wrap py-14 lg:py-16">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <div className="flex items-center gap-4 mb-4"><span className="slant-mark" aria-hidden /><p className="eyebrow">Our Clients</p></div>
              <h2 className="font-heading text-2xl sm:text-3xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Trusted across <span className="gt">industries.</span></h2>
            </div>
            <p className="text-[13px] font-medium text-slate-500 max-w-sm md:text-right">Organizations that rely on our equipment for critical processing and sterilization.</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-px bg-slate-100 border border-slate-100 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {CLIENTS.map((src, i) => (
              <div key={i} className="flex items-center justify-center bg-white p-4 sm:p-5 grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition duration-300">
                <Image src={src} alt={`Client ${i + 1}`} width={120} height={70} className="h-10 sm:h-11 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
