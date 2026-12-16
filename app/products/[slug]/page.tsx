import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHead from "@/components/PageHead";
import EnquiryForm from "@/components/EnquiryForm";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, SITE } from "@/lib/data";

type Props = { params: { slug: string } };

export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }

export function generateMetadata({ params }: Props): Metadata {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/products/${p.slug}` }, openGraph: { title: p.name, description: p.summary, images: [p.image] } };
}

export default function ProductPage({ params }: Props) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.summary, category: p.category, image: p.image, brand: { "@type": "Brand", name: SITE.short }, manufacturer: { "@type": "Organization", name: SITE.name } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead title={p.name} sub={p.summary} crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: p.name }]} label={p.category} />

      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6">
            <div className="img-frame bg-aureole-surface border border-slate-100 g-top">
              <div className="relative aspect-[4/3]">
                <Image src={p.image} alt={p.name} fill className="object-contain p-8" sizes="(max-width: 1024px) 100vw, 50vw" priority />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-px bg-slate-100 border border-t-0 border-slate-100">
              {[{ k: "Category", v: p.category }, { k: "Manufacturer", v: "Aureole" }, { k: "Supply", v: "India & Export" }].map((m) => (
                <div key={m.k} className="bg-white px-4 py-4">
                  <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">{m.k}</p>
                  <p className="mt-1 text-[13px] font-bold text-aureole-slate">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 lg:pl-4">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Product Overview</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">{p.name}</h2>
            <p className="mt-6 text-[15px] font-medium leading-relaxed text-slate-500">{p.summary}</p>

            <div className="mt-8 border-t border-slate-100 pt-7">
              <h3 className="text-[10px] font-black font-heading uppercase tracking-[0.2em] text-aureole-slate">Typical Applications</h3>
              <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                {p.applications.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-[14px] text-slate-600"><CheckCircle2 className="h-4 w-4 shrink-0 text-aureole-blue mt-0.5" aria-hidden />{a}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 g-left pl-5 py-1">
              <p className="text-[14px] leading-relaxed text-slate-600"><span className="font-bold text-aureole-slate">Specifications on request.</span> Configurations, capacity and documentation can be discussed based on your process requirement.</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/contact?product=${p.slug}`} className="btn-g">Enquire About This Product <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/products" className="btn-g-o">All Products</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-aureole-soft border-y border-slate-100 py-16 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Product Enquiry</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Discuss your <span className="gt">requirement.</span></h2>
            <p className="mt-5 text-[15px] font-medium leading-relaxed text-slate-500 max-w-md">Share application details, capacity and operating needs. We will respond with the right configuration.</p>
            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6 text-[14px]">
              <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Phone</p><a className="mt-1 block font-semibold text-aureole-slate hover:text-aureole-cyan" href={SITE.phoneHref}>{SITE.phone}</a></div>
              <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Email</p><a className="mt-1 block font-semibold text-aureole-slate hover:text-aureole-cyan break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-100 p-6 sm:p-8 g-top">
              <EnquiryForm product={p.slug} />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="wrap">
            <div className="flex items-end justify-between gap-4 mb-10 border-b border-slate-100 pb-6">
              <div>
                <div className="flex items-center gap-4 mb-4"><span className="slant-mark" aria-hidden /><p className="eyebrow">Related Products</p></div>
                <h2 className="font-heading text-2xl sm:text-3xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">More in {p.category.toLowerCase()}</h2>
              </div>
              <Link href="/products" className="text-[10px] font-black font-heading uppercase tracking-[0.16em] text-aureole-slate hover:text-aureole-cyan">View all</Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <ProductCard key={r.slug} p={r} index={i} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
