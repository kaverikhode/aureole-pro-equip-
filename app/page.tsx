"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal, { RevealItem, RevealStagger } from "@/components/Reveal";
import { ABOUT_IMAGE, CAPABILITIES, CLIENTS, DIRECTOR_IMAGE, INDUSTRIES, PRODUCTS, SITE } from "@/lib/data";

const WHY = ["Application-led engineering", "Controlled manufacturing", "Quality-driven execution", "Application-specific configurations", "Long-term service support"];
const HERO_CHAMBERS = [PRODUCTS[5], PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]].filter(Boolean);

export default function Home() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [heroIdx, setHeroIdx] = useState(0);
  useEffect(() => {
    if (reduce || HERO_CHAMBERS.length < 2) return;
    const t = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_CHAMBERS.length), 3200);
    return () => clearInterval(t);
  }, [reduce]);
  const heroChamber = HERO_CHAMBERS[heroIdx] || PRODUCTS[5];

  return (
    <>
      <section ref={heroRef} className="relative overflow-hidden" style={{ background: "radial-gradient(circle at 8% 8%, rgba(0,121,172,0.12), transparent 30%), radial-gradient(circle at 92% 16%, rgba(0,121,172,0.09), transparent 30%), linear-gradient(180deg,#f7fbfe 0%,#ffffff 52%,#edf7fc 100%)" }}>
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -left-28 top-8 h-80 w-80 rounded-full bg-[#0079ac]/10 blur-3xl hero-drift" />
          <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#005f87]/10 blur-3xl hero-drift-slow" />
          <div className="absolute inset-0 opacity-[0.22]" style={{ backgroundImage: "radial-gradient(rgba(0,121,172,0.18) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        </div>
        <div className="wrap relative">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center min-h-[min(76vh,700px)] pt-4 pb-12 lg:pt-6 lg:pb-16">
            <div className="lg:col-span-6 max-w-2xl">
              <motion.h1 initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.04, ease: [0.22, 1, 0.36, 1] }} className="group font-sans font-bold tracking-tight text-[#001730] max-w-[820px] cursor-default" style={{ fontSize: "clamp(2.75rem, 5.5vw, 4.85rem)", lineHeight: 1.05 }}>
                <span className="block transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:text-[#0079ac]">Precision-built equipment for</span>
                <span className="mt-2 block bg-gradient-to-r from-[#0079ac] to-[#005f87] bg-clip-text text-transparent transition-all duration-500 ease-out group-hover:from-[#2b91bd] group-hover:to-[#0079ac]">Pharma Processing.</span>
              </motion.h1>

              <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }} className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/products" className="inline-flex items-center rounded-lg px-7 py-3.5 text-[14px] font-medium text-white bg-[#0079ac] shadow-[0_10px_24px_-12px_rgba(0,121,172,.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#005f87]">
                  Explore products
                </Link>
                <Link href="/contact" className="inline-flex items-center rounded-lg px-7 py-3.5 text-[14px] font-medium text-[#0079ac] border border-[#0079ac]/20 bg-white/75 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0079ac]/50 hover:bg-white">
                  Contact us
                </Link>
              </motion.div>
            </div>

            <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }} className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-[660px] lg:ml-auto lg:mr-0">
                <div className="absolute left-1/2 top-[9%] h-[72%] w-[78%] -translate-x-1/2 rounded-t-full bg-[linear-gradient(180deg,#0b3a63_0%,#012845_58%,#001a30_100%)] shadow-[0_30px_80px_-24px_rgba(0,24,48,.7)]" aria-hidden />
                <div className="absolute left-1/2 top-[15%] h-[60%] w-[62%] -translate-x-1/2 rounded-t-full border-t border-l border-r border-white/25" aria-hidden />
                <div className="relative aspect-[5/4] lg:aspect-[4/4.1] max-h-[540px]">
                  <div className={reduce ? "absolute inset-[7%]" : "absolute inset-[7%] hero-float"}>
                    <AnimatePresence mode="wait">
                      <motion.div key={heroChamber.slug} initial={reduce ? false : { opacity: 0, scale: 0.92, y: 22, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }} exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.06, y: -16, filter: "blur(10px)" }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
                        <Image src={heroChamber.image} alt={heroChamber.name} fill priority={heroIdx === 0} className="object-contain object-center drop-shadow-[0_18px_28px_rgba(0,47,74,0.22)]" sizes="(max-width: 1024px) 100vw, 50vw" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="pointer-events-none absolute bottom-[6%] left-1/2 h-6 w-[55%] -translate-x-1/2 rounded-[100%] bg-[#003f5f]/10 blur-md" aria-hidden />
                </div>
                <div className="relative mt-2 flex items-center justify-between gap-4 px-2">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.04em] text-[#0079ac]">Featured equipment</p>
                    <p className="mt-1 text-[13px] font-medium text-[#001730]">{heroChamber.name}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {HERO_CHAMBERS.map((c, i) => (
                      <button key={c.slug} type="button" aria-label={c.name} onClick={() => setHeroIdx(i)} className={`h-1.5 rounded-full transition-all duration-300 ${i === heroIdx ? "w-6 bg-[#0079ac]" : "w-1.5 bg-[#0079ac]/25 hover:bg-[#0079ac]/50"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Capabilities</p></div>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">From design to <span className="gt">delivery.</span></h2>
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
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-aureole-slate group-hover:text-aureole-blue transition-colors duration-300">{c.title}</h3>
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
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">Equipment built for <span className="gt">real process.</span></h2>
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
                  <h3 className="mt-4 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-aureole-slate leading-tight">{featured.name}</h3>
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
                        <p className="font-sans text-[15px] font-medium tracking-tight text-aureole-slate group-hover:text-aureole-cyan transition-colors truncate">{p.name}</p>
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
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">
                Practical engineering.
                <span className="block text-slate-400">Built for site.</span>
              </h2>
              <p className="mt-7 text-justify text-[15px] font-medium leading-relaxed text-slate-500 max-w-lg">
                Aureole Process Equipment designs and manufactures autoclaves, sterilizers, and process systems for pharmaceutical, biotechnology, healthcare, and industrial applications. Our engineering-led approach, disciplined manufacturing, and strict quality checks ensure dependable performance in demanding operating environments.
              </p>
              <div className="mt-8 space-y-3">
                {WHY.map((w) => (
                  <div key={w} className="flex items-start gap-3 text-[14px] font-medium text-slate-600">
                    <span className="mt-[7px] h-2 w-2 rotate-45 bg-[#00b7f1] shadow-[0_0_0_4px_rgba(0,183,241,0.10)]" aria-hidden />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-g mt-9 rounded-lg">More About Company</Link>
            </Reveal>

            <Reveal delay={0.08} className="xl:col-span-7">
              <div className="relative">
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-[#00b7f1]/20" aria-hidden />
                <div className="absolute -left-5 bottom-10 h-28 w-40 rounded-[2rem] bg-gradient-to-br from-[#00b7f1]/12 to-[#1d69b0]/6 blur-xl" aria-hidden />
                <div className="frame-slant">
                  <div className="frame-media img-frame aspect-[16/10] overflow-hidden rounded-xl border border-white/80 bg-[#eef7fd] shadow-[0_18px_45px_-24px_rgba(0,23,48,.25)]">
                    <Image src={ABOUT_IMAGE} alt="Aureole manufacturing facility and process equipment" fill className="object-cover" sizes="(max-width: 1280px) 100vw, 58vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001730]/60 via-[#0079ac]/5 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-px bg-white/40" />
                  </div>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-px border border-slate-100 bg-slate-100">
                <div className="bg-white px-6 py-5">
                  <p className="font-sans text-3xl font-semibold tracking-tight text-aureole-slate">27<span className="gt">+</span></p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">Years of experience</p>
                </div>
                <div className="bg-white px-6 py-5">
                  <p className="font-sans text-3xl font-semibold tracking-tight text-aureole-slate">B2B<span className="gt">.</span></p>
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
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">One standard. <span className="gt">Many industries.</span></h2>
            </div>
            <p className="text-[15px] font-medium leading-relaxed text-slate-500 max-w-md">Equipment built for the operating realities of clean, regulated and heavy-duty environments.</p>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-12">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.03} className={i === 0 ? "xl:col-span-7" : i === 1 ? "xl:col-span-5" : "xl:col-span-3"}>
                <article className="group card g-top overflow-hidden bg-white h-full">
                  <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
                    <Image src={ind.image} alt={ind.name} fill className="object-cover transition duration-700 group-hover:scale-[1.03]" sizes={i < 2 ? "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 55vw" : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"} />
                    <div className="absolute inset-0 bg-gradient-to-t from-aureole-slate/70 via-aureole-slate/10 to-transparent" />
                    <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-aureole-slate">0{i + 1}</span>
                    {i < 2 && <span className="absolute bottom-4 right-4 bg-[#0079ac] px-3 py-1.5 text-[10px] font-medium text-white">Key sector</span>}
                  </div>
                  <div className={`${i < 2 ? "p-7" : "p-6"}`}>
                    <h3 className={`font-sans font-semibold tracking-tight text-aureole-slate ${i < 2 ? "text-2xl" : "text-xl"}`}>{ind.name}</h3>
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
                <p className="font-sans text-xl font-semibold tracking-tight text-aureole-slate">Dr. Kiran Badgujar</p>
                <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-aureole-blue">Director</p>
              </div>
            </div>
            <div className="lg:col-span-8 lg:pt-8">
              <div className="g-left pl-8 sm:pl-10">
                <p className="font-sans text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15] text-aureole-slate max-w-3xl">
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

      <section className="bg-white border-y border-slate-100/80">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <div className="flex items-center gap-4 mb-4"><span className="slant-mark" aria-hidden /><p className="eyebrow">Our clients</p></div>
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">Trusted across <span className="gt">industries.</span></h2>
            </div>
            <p className="text-[14px] font-medium leading-relaxed text-slate-500 max-w-sm md:text-right">Organizations that rely on our equipment for critical processing and sterilization.</p>
          </Reveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
            {CLIENTS.map((src, i) => (
              <div key={i} className="group flex items-center justify-center rounded-xl border border-slate-100 bg-[#f8fbfd] px-4 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#00b7f1]/20 hover:bg-white hover:shadow-[0_12px_28px_-18px_rgba(0,23,48,.25)]">
                <Image src={src} alt={`Client ${i + 1}`} width={120} height={70} className="h-9 sm:h-10 w-auto object-contain grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
