import type { Metadata } from "next";
import Image from "next/image";
import PageHead from "@/components/PageHead";
import CTA from "@/components/CTA";
import { PRODUCTS, ABOUT_IMAGE, DIRECTOR_IMAGE, HERO_SLIDES } from "@/lib/data";

export const metadata: Metadata = { title: "Gallery", description: "Product and facility images from Aureole Process Equipment." };

const images = [
  ...HERO_SLIDES.map((src, i) => ({ src, alt: `Aureole manufacturing facility ${i + 1}`, type: "Facility" })),
  { src: ABOUT_IMAGE, alt: "Aureole Process Equipment facility", type: "Facility" },
  { src: DIRECTOR_IMAGE, alt: "Director - Aureole Process Equipment", type: "Team" },
  ...PRODUCTS.map((p) => ({ src: p.image, alt: p.name, type: "Product" })),
];

export default function Gallery() {
  return (
    <>
      <PageHead title="Gallery" sub="A visual look at our products, facility and manufacturing environment." crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]} />
      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((im, i) => (
            <figure key={i} className="group border border-slate-200 bg-white">
              <div className="img-frame aspect-[4/3] bg-[#f6f8fa]">
                <Image src={im.src} alt={im.alt} fill className="object-contain p-4 transition duration-500 group-hover:scale-[1.02]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <span className="absolute left-4 top-4 bg-white/95 border border-slate-200 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-slate-600">{im.type}</span>
              </div>
              <figcaption className="px-4 py-3 text-[13px] font-medium text-brand-dark border-t border-slate-200">{im.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
