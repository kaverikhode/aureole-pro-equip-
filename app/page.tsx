"use client";
import Link from "next/link";
import Image from "next/image";


import Reveal, { RevealItem, RevealStagger } from "@/components/Reveal";
import HeroFrame from "@/components/HeroFrame";
import { ABOUT_IMAGE, CAPABILITIES, CLIENTS, DIRECTOR_IMAGE, INDUSTRIES, PRODUCTS, SITE } from "@/lib/data";

const WHY = ["Application-led engineering", "Controlled manufacturing", "Quality-driven execution", "Application-specific configurations", "Long-term service support"];

export default function Home() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);


  return (
    <>
      <HeroFrame />

      <section className="bg-white">
        <div className="wrap py-16 lg:py-20">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Capabilities</p></div>
              <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-aureole-slate">From design to <span className="gt">delivery.</span></h2>
            </div>
            <p className="max-w-md text-[15px] font-medium leading-relaxed text-slate-500">Practical engineering backed by manufacturing, quality control and testing.</p>
          </Reveal>
          <RevealStagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {CAPABILITIES.map((c, i) => (
              <RevealItem key={c.title}>
                <Link href={c.href} className="group block h-full rounded-2xl border border-slate-100 bg-[#F8FBFE] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(0,21,41,0.28)]">
                  <div className="flex items-center justify-between gap-4 mb-8">
                    <span className="text-[13px] font-medium text-aureole-blue">0{i + 1}</span>
                  </div>
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-aureole-slate group-hover:text-aureole-blue transition-colors duration-300">{c.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-500">{c.text}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-[#F8FBFE]">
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
                  <Image src={featured.image} alt={featured.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 35vw" />
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-white border border-slate-100 px-3 py-1.5 text-[13px] font-medium text-aureole-blue">{featured.category}</span>
                </Link>
                <div className="p-8 flex flex-col">
                  <p className="text-[13px] font-medium text-aureole-blue">Featured Equipment</p>
                  <h3 className="mt-4 font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-aureole-slate leading-tight">{featured.name}</h3>
                  <p className="mt-4 text-[14px] leading-relaxed text-slate-500 flex-1">{featured.summary}</p>
                  <ul className="mt-6 space-y-2.5">
                    {featured.applications.map((a) => (
                      <li key={a} className="flex items-center gap-3 text-[13px] font-medium text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-[#0079ac]" aria-hidden />{a}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-5 items-center">
                    <Link href={`/products/${featured.slug}`} className="inline-flex items-center gap-2 text-[13px] font-medium text-aureole-slate hover:text-[#0079ac] transition-colors">View Details</Link>
                    <Link href={`/contact?product=${featured.slug}`} className="text-[13px] font-medium text-slate-400 hover:text-aureole-slate transition-colors">Enquire</Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="xl:col-span-5">
              <div className="card g-top bg-white h-full">
                <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-slate-400">More Equipment</p>
                  <span className="text-[10px] font-bold text-aureole-blue">{PRODUCTS.length} products</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {rest.map((p, i) => (
                    <Link key={p.slug} href={`/products/${p.slug}`} className="group flex items-center gap-4 px-6 py-4 hover:bg-aureole-soft transition-colors">
                      <span className="text-[13px] font-medium tabular-nums text-slate-300 w-5">0{i + 2}</span>
                      <div className="min-w-0 flex-1">
                        <p className="font-sans text-[15px] font-medium tracking-tight text-aureole-slate group-hover:text-[#0079ac] transition-colors truncate">{p.name}</p>
                        <p className="mt-0.5 text-[13px] font-medium text-slate-400">{p.category}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="px-6 py-5 border-t border-slate-100">
                  <Link href="/products" className="inline-flex items-center gap-2 text-[13px] font-medium text-aureole-slate hover:text-[#0079ac] transition-colors">Browse full catalog</Link>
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
              <p className="mt-7 text-[15px] font-medium leading-relaxed text-slate-500 max-w-lg">
                Aureole Process Equipment designs and manufactures autoclaves, sterilizers, and process systems for pharmaceutical, biotechnology, healthcare, and industrial applications. Our engineering-led approach, disciplined manufacturing, and strict quality checks ensure dependable performance in demanding operating environments.
              </p>
              <div className="mt-8 space-y-3">
                {WHY.map((w) => (
                  <div key={w} className="flex items-start gap-3 text-[14px] font-medium text-slate-600">
                    <span className="mt-[8px] h-1.5 w-1.5 rounded-full bg-[#0079ac]" aria-hidden />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-g mt-9 rounded-lg">More About Company</Link>
            </Reveal>

            <Reveal delay={0.08} className="xl:col-span-7">
              <div className="relative">
                                                <div className="frame-slant">
                  <div className="frame-media img-frame rounded-2xl aspect-[16/10] overflow-hidden rounded-xl border border-white/80 bg-[#eef7fd] shadow-[0_18px_45px_-24px_rgba(0,23,48,.25)]">
                    <Image src={ABOUT_IMAGE} alt="Aureole manufacturing facility and process equipment" fill className="object-cover" sizes="(max-width: 1280px) 100vw, 58vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001730]/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 h-px bg-white/40" />
                  </div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-100 bg-[#F8FBFE] px-6 py-5">
                  <p className="font-sans text-3xl font-semibold tracking-tight text-aureole-slate">27<span className="gt">+</span></p>
                  <p className="mt-1 text-[13px] font-medium text-slate-400">Years of experience</p>
                </div>
                <div className="rounded-2xl border border-slate-100 bg-[#F8FBFE] px-6 py-5">
                  <p className="font-sans text-3xl font-semibold tracking-tight text-aureole-slate">B2B<span className="gt">.</span></p>
                  <p className="mt-1 text-[13px] font-medium text-slate-400">Pharma & industrial focus</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FBFE]">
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
                    <div className="absolute inset-0 bg-gradient-to-t from-aureole-slate/40 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-medium text-aureole-slate">0{i + 1}</span>
                    {i < 2 && <span className="absolute bottom-4 right-4 rounded-full bg-[#0079ac] px-3 py-1.5 text-[10px] font-medium text-white">Key sector</span>}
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
                <div className="frame-media img-frame rounded-2xl aspect-[4/4.8] border border-slate-100 bg-slate-50">
                  <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director of Aureole Process Equipment" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 30vw" />
                </div>
              </div>
              <div className="mt-5 max-w-sm border-t border-slate-100 pt-5">
                <p className="font-sans text-xl font-semibold tracking-tight text-aureole-slate">Dr. Kiran Badgujar</p>
                <p className="mt-1 text-[13px] font-medium text-aureole-blue">Director</p>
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
              <div className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
                {[{ k: "Focus", v: "Quality & reliability" }, { k: "Approach", v: "Application-led engineering" }, { k: "Commitment", v: "Long-term customer trust" }].map((item) => (
                  <div key={item.k} className="rounded-2xl border border-slate-100 bg-[#F8FBFE] px-6 py-5">
                    <p className="text-[13px] font-medium text-slate-400">{item.k}</p>
                    <p className="mt-2 text-[14px] font-bold text-aureole-slate leading-snug">{item.v}</p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-g-o mt-8">Read Full Story</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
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
