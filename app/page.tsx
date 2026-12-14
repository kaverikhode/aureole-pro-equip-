import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import CTA from "@/components/CTA";
import { ABOUT_IMAGE, CAPABILITIES, CLIENTS, DIRECTOR_IMAGE, INDUSTRIES, PRODUCTS, SITE } from "@/lib/data";

const WHY = ["Industry experience", "Engineering expertise", "Quality-focused manufacturing", "Customer-centric approach", "Customized engineering solutions"];

export default function Home() {
  const featured = PRODUCTS[0];
  const rest = PRODUCTS.slice(1);
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-dark text-white overflow-hidden">
        <div className="wrap">
          <div className="py-16 sm:py-20 lg:py-24 max-w-4xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8">
                <p className="eyebrow !text-brand-light">Aureole Process Equipment Pvt. Ltd.</p>
                <span className="hidden sm:block h-3 w-px bg-white/20" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400">Nashik, Maharashtra, India</p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-heading text-[2.5rem] sm:text-5xl xl:text-[4rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white max-w-4xl">
                Process equipment
                <span className="block text-brand-light">built for reliable</span>
                <span className="block">sterilization.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-2xl text-[16px] sm:text-[17px] leading-8 text-slate-300">
                We manufacture autoclaves, sterilizers and pharmaceutical process systems for applications where consistency, hygiene and performance are non-negotiable.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
              <Link href="/products" className="inline-flex items-center gap-2 bg-brand-light px-7 py-3.5 text-[13px] font-bold tracking-wide text-brand-dark transition hover:bg-white">
                Explore Products <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 border-b border-white/35 pb-1 text-[13px] font-bold tracking-wide text-white hover:border-brand-light hover:text-brand-light transition-colors">
                Request a quote <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 text-[13px] font-semibold text-slate-300 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-brand-light" aria-hidden /> {SITE.phone}
              </a>
            </Reveal>

            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[.16em] text-slate-400">
              <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-light" aria-hidden />Malegaon MIDC, Nashik</span>
              <span>Pharma / Biotech / Industrial</span>
              <span>Manufacturer &amp; Supplier</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white border-b border-slate-200">
        <div className="wrap py-10 lg:py-12">
          <div className="flex items-end justify-between gap-6 mb-8">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-brand-dark">From design to tested delivery.</h2>
            </div>
            <p className="hidden md:block text-[13px] text-slate-500 max-w-xs text-right">Practical engineering backed by manufacturing and testing.</p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
            {CAPABILITIES.map((c, i) => (
              <Link key={c.title} href={c.href} className="group bg-white p-6 hover:bg-[#fbfcfd] transition-colors">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="section-no">0{i + 1}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-brand transition-colors" aria-hidden />
                </div>
                <h3 className="font-heading text-[17px] font-bold text-brand-dark leading-snug group-hover:text-brand transition-colors">{c.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-slate-600">{c.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-18 lg:py-20 bg-alt border-b border-slate-200">
        <div className="wrap">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Product range</p>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold leading-[1.1] text-brand-dark">Equipment made for regulated and industrial environments.</h2>
              <p className="mt-4 text-[15px] leading-7 text-slate-600">From sterilization to clean utilities, each unit is configured around the process requirement.</p>
            </div>
            <Link href="/products" className="btn-g-o w-fit shrink-0">View all products</Link>
          </Reveal>

          <div className="grid gap-5 xl:grid-cols-12">
            <Reveal className="xl:col-span-7">
              <article className="card h-full grid md:grid-cols-2">
                <Link href={`/products/${featured.slug}`} className="img-frame min-h-[280px] bg-[#f6f8fa] border-b md:border-b-0 md:border-r border-slate-200 block">
                  <Image src={featured.image} alt={featured.name} fill className="object-contain p-8" sizes="(max-width: 768px) 100vw, 35vw" />
                  <span className="absolute left-4 top-4 z-10 bg-white/95 border border-slate-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-slate-600">{featured.category}</span>
                </Link>
                <div className="p-7 flex flex-col">
                  <p className="text-[11px] font-bold uppercase tracking-[.18em] text-brand">Featured product</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold text-brand-dark leading-tight">{featured.name}</h3>
                  <p className="mt-4 text-[14px] leading-7 text-slate-600 flex-1">{featured.summary}</p>
                  <ul className="mt-5 space-y-2">
                    {featured.applications.map((a) => (
                      <li key={a} className="flex items-center gap-2 text-[13px] text-slate-700"><span className="h-1 w-1 rounded-full bg-brand" aria-hidden />{a}</li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-4 items-center">
                    <Link href={`/products/${featured.slug}`} className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-dark hover:text-brand">View details <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                    <Link href={`/contact?product=${featured.slug}`} className="text-[13px] font-semibold text-slate-500 hover:text-brand-dark underline decoration-slate-300 underline-offset-4">Enquire</Link>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.06} className="xl:col-span-5">
              <div className="border border-slate-200 bg-white h-full">
                <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">More products</p>
                  <span className="text-[11px] font-semibold text-slate-500">{PRODUCTS.length} total</span>
                </div>
                <div className="divide-y divide-slate-200">
                  {rest.map((p, i) => (
                    <Link key={p.slug} href={`/products/${p.slug}`} className="group flex items-center gap-4 px-5 py-4 hover:bg-[#fbfcfd] transition-colors">
                      <span className="text-[11px] font-bold tabular-nums text-slate-400 w-5">{String(i + 2).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <p className="font-heading text-[15px] font-bold text-brand-dark group-hover:text-brand transition-colors truncate">{p.name}</p>
                        <p className="text-[12px] text-slate-500 mt-0.5">{p.category}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-brand shrink-0 transition-colors" aria-hidden />
                    </Link>
                  ))}
                </div>
                <div className="px-5 py-4 border-t border-slate-200">
                  <Link href="/products" className="inline-flex items-center gap-2 text-[13px] font-bold text-brand-dark hover:text-brand">Browse full catalog <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* About / proof */}
      <section className="py-18 lg:py-20 bg-white">
        <div className="wrap">
          <div className="grid gap-10 xl:grid-cols-12 items-start">
            <Reveal className="xl:col-span-5">
              <p className="eyebrow">About Aureole</p>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold leading-[1.08] text-brand-dark max-w-lg">
                Practical engineering.
                <span className="block text-slate-500">Built to perform on site.</span>
              </h2>
              <p className="mt-6 text-[15px] leading-7 text-slate-600 max-w-lg">
                Aureole Process Equipment manufactures autoclaves, sterilizers and process systems for pharmaceutical, biotech, healthcare and industrial use. We combine experienced engineering with hands-on manufacturing to deliver equipment that fits real operating conditions.
              </p>
              <div className="mt-8 space-y-3">
                {WHY.map((w) => (
                  <div key={w} className="flex items-start gap-3 text-[14px] text-brand-dark">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-brand" aria-hidden />
                    <span>{w}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-ghost mt-8">More about the company <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </Reveal>

            <Reveal delay={0.08} className="xl:col-span-7">
              <div className="img-frame aspect-[16/9] border border-slate-200">
                <Image src={ABOUT_IMAGE} alt="Aureole manufacturing facility and process equipment" fill className="object-cover" sizes="(max-width: 1280px) 100vw, 58vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/35 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <div className="inline-flex items-end gap-5 bg-white/95 backdrop-blur-sm border border-slate-200 px-6 py-5">
                    <div>
                      <div className="font-heading text-4xl font-extrabold text-brand-dark leading-none">27<span className="text-brand">+</span></div>
                      <div className="mt-2 text-[11px] font-bold uppercase tracking-[.16em] text-slate-500">Years of experience</div>
                    </div>
                    <div className="h-12 w-px bg-slate-200 hidden sm:block" aria-hidden />
                    <p className="hidden sm:block text-[13px] leading-6 text-slate-600 max-w-[220px]">Serving pharma, biotech, chemical and industrial customers.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-18 lg:py-20 bg-[#fbfcfd] border-y border-slate-200">
        <div className="wrap">
          <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Industries served</p>
              <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold leading-[1.1] text-brand-dark">One manufacturing standard. <span className="text-slate-500">Many applications.</span></h2>
            </div>
            <p className="text-[14px] leading-7 text-slate-600 max-w-md">Equipment built for the operating realities of clean, regulated and heavy-duty environments.</p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.03}>
                <div className="group relative min-h-[210px] overflow-hidden border border-slate-200 bg-brand-dark">
                  <Image src={ind.image} alt={ind.name} fill className="object-cover opacity-55 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-40" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/45 to-brand-dark/10" />
                  <div className="relative flex h-full min-h-[210px] flex-col justify-end p-6">
                    <span className="text-[11px] font-bold tracking-[.18em] text-brand-light tabular-nums">0{i + 1}</span>
                    <h3 className="mt-2 font-heading text-xl font-bold text-white leading-tight">{ind.name}</h3>
                    <p className="mt-2 text-[13px] leading-6 text-slate-300 max-w-xs">{ind.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Director note */}
      <section className="py-18 lg:py-20 bg-white">
        <div className="wrap">
          <Reveal className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <p className="eyebrow">From the director</p>
              <div className="mt-6 img-frame aspect-[4/4.8] max-w-sm border border-slate-200 bg-slate-100">
                <Image src={DIRECTOR_IMAGE} alt="Dr. Kiran Badgujar, Director of Aureole Process Equipment" fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 30vw" />
              </div>
              <div className="mt-4 max-w-sm border-t border-slate-200 pt-4">
                <p className="font-heading text-lg font-bold text-brand-dark">Dr. Kiran Badgujar</p>
                <p className="text-[13px] text-slate-500">Director, Aureole Process Equipment</p>
              </div>
            </div>
            <div className="lg:col-span-8 lg:pt-10">
              <div className="font-heading text-[4.5rem] leading-none text-brand/15 select-none" aria-hidden>&ldquo;</div>
              <blockquote className="-mt-8 max-w-3xl">
                <p className="font-heading text-2xl sm:text-[2rem] leading-[1.35] font-semibold text-brand-dark tracking-tight">
                  Our journey began as a visionary dream and evolved into a thriving reality, radiating the aura of innovation and excellence.
                </p>
                <p className="mt-6 text-[15px] leading-7 text-slate-600 max-w-2xl">
                  Over 27+ years of work experience, I have witnessed the transformative power of innovation and the importance of integrity and reliability in our industry. These principles remain at the heart of our growth and every piece of equipment we deliver.
                </p>
              </blockquote>
              <div className="mt-10 grid sm:grid-cols-3 gap-6 border-t border-slate-200 pt-7 max-w-3xl">
                {[{ k: "Focus", v: "Quality & reliability" }, { k: "Approach", v: "Application-led engineering" }, { k: "Commitment", v: "Long-term customer trust" }].map((item) => (
                  <div key={item.k}>
                    <p className="text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">{item.k}</p>
                    <p className="mt-2 text-[14px] font-semibold text-brand-dark leading-6">{item.v}</p>
                  </div>
                ))}
              </div>
              <Link href="/about" className="btn-ghost mt-8">Read the full story <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clients */}
      <section className="py-14 lg:py-16 bg-alt border-t border-slate-200">
        <div className="wrap">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <p className="eyebrow">Customers</p>
              <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-brand-dark">Trusted across industries.</h2>
            </div>
            <p className="text-[13px] text-slate-500 max-w-sm md:text-right">Organizations that rely on our equipment for critical processing and sterilization.</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-px bg-slate-200 border border-slate-200 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {CLIENTS.map((src, i) => (
              <div key={i} className="flex items-center justify-center bg-white p-4 sm:p-5 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition duration-300">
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
