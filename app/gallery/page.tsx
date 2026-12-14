import type { Metadata } from "next";
import Image from "next/image";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import { PRODUCTS, ABOUT_IMAGE, DIRECTOR_IMAGE, HERO_SLIDES } from "@/lib/data";

export const metadata: Metadata = { title: "Gallery", description: "Product and facility images from Aureole Process Equipment." };

const images = [
  ...HERO_SLIDES.map((src, i) => ({ src, alt: `Aureole manufacturing facility ${i + 1}` })),
  { src: ABOUT_IMAGE, alt: "Aureole Process Equipment facility" },
  { src: DIRECTOR_IMAGE, alt: "Director - Aureole Process Equipment" },
  ...PRODUCTS.map((p) => ({ src: p.image, alt: p.name })),
];

export default function Gallery() {
  return (
    <>
      <PageHead title="Gallery" sub="A glimpse of our products and manufacturing." crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <section className="py-16">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((im, i) => (
            <figure key={i} className="group overflow-hidden rounded-md border bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-slate-50">
                <Image src={im.src} alt={im.alt} fill className="object-contain p-3 transition duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
              </div>
              <figcaption className="px-4 py-3 text-sm font-semibold text-brand-dark border-t">{im.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
