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
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: p.name, description: p.summary, images: [p.image] },
  };
}

export default function ProductPage({ params }: Props) {
  const p = PRODUCTS.find((x) => x.slug === params.slug);
  if (!p) notFound();
  const related = PRODUCTS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.summary, category: p.category, image: p.image, brand: { "@type": "Brand", name: SITE.short }, manufacturer: { "@type": "Organization", name: SITE.name } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHead title={p.name} sub={p.category} crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: p.name }]} />

      <section className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-2 items-start">
          <div className="rounded-md border bg-white p-6 shadow-sm g-top">
            <div className="relative aspect-[4/3]">
              <Image src={p.image} alt={p.name} fill className="object-contain" sizes="(max-width: 1024px) 100vw, 50vw" priority />
            </div>
          </div>
          <div>
            <p className="eyebrow">{p.category}</p>
            <h2 className="mt-2 font-heading text-3xl font-extrabold text-brand-dark">Overview</h2>
            <p className="mt-4 text-slate-600 leading-relaxed text-lg">{p.summary}</p>

            <h3 className="mt-8 font-heading text-xl font-bold text-brand-dark">Applications</h3>
            <ul className="mt-4 space-y-3">
              {p.applications.map((a) => (
                <li key={a} className="flex items-start gap-3 text-slate-700"><CheckCircle2 className="h-5 w-5 shrink-0 text-brand mt-0.5" aria-hidden />{a}</li>
              ))}
            </ul>

            <div className="mt-8 rounded-md bg-brand-pale/60 border border-brand/10 p-5">
              <p className="text-sm text-slate-700"><span className="font-semibold text-brand-dark">Note:</span> Technical specifications and configurations are available on request. Contact our team for detailed requirements.</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/contact?product=${p.slug}`} className="btn-g">Enquire Now <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/products" className="btn-g-o">All Products</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-alt py-16">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Product Enquiry</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-dark md:text-3xl">Enquire about {p.name}</h2>
            <p className="mt-3 text-slate-600">Share your requirement and our team will get back to you with the right solution.</p>
            <div className="mt-6 space-y-3 text-sm text-slate-700">
              <p><span className="font-semibold">Phone:</span> <a className="text-brand hover:underline" href={SITE.phoneHref}>{SITE.phone}</a></p>
              <p><span className="font-semibold">Email:</span> <a className="text-brand hover:underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </div>
          </div>
          <div className="rounded-md border bg-white p-6 shadow-sm">
            <EnquiryForm product={p.slug} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16">
          <div className="wrap">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="eyebrow">Related Products</p>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-dark">You May Also Need</h2>
              </div>
              <Link href="/products" className="text-sm font-bold text-brand hover:underline">View all</Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
