import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import PageHead from "@/components/PageHead";
import EnquiryForm from "@/components/EnquiryForm";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Aureole Process Equipment Pvt. Ltd. in Sinnar, Nashik for autoclave and process equipment enquiries.",
};

export default function Contact({ searchParams }: { searchParams: { product?: string } }) {
  return (
    <>
      <PageHead title="Contact" sub="Send your requirement, request a quotation, or speak with our team about the right equipment." crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Enquiry Form</p></div>
            <h2 className="font-heading text-3xl sm:text-4xl font-[950] uppercase tracking-tighter leading-none text-aureole-slate">Tell us what you <span className="gt">need.</span></h2>
            <p className="mt-4 text-[15px] font-medium leading-relaxed text-slate-500 max-w-xl">Share your application, product interest and any operating details. We’ll get back with a practical response.</p>
            <div className="mt-8 border border-slate-100 bg-white p-6 md:p-8 g-top">
              <EnquiryForm product={searchParams.product} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-slate-100 bg-aureole-soft p-7 g-top">
              <div className="flex items-center gap-4 mb-5"><span className="slant-mark" aria-hidden /><p className="eyebrow">Contact Details</p></div>
              <h2 className="font-heading text-2xl font-black tracking-tight text-aureole-slate">{SITE.short}</h2>
              <p className="text-[13px] text-slate-500 mt-1">{SITE.name}</p>

              <div className="mt-8 space-y-5 text-[14px]">
                <div className="flex gap-4 border-t border-slate-200/70 pt-5">
                  <span className="g-ico !w-10 !h-10"><MapPin className="h-4 w-4" aria-hidden /></span>
                  <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Address</p><p className="mt-1.5 text-slate-600 leading-relaxed">{SITE.address}</p></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200/70 pt-5">
                  <span className="g-ico !w-10 !h-10"><Phone className="h-4 w-4" aria-hidden /></span>
                  <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Phone</p><a href={SITE.phoneHref} className="mt-1.5 block font-semibold text-aureole-slate hover:text-aureole-cyan">{SITE.phone}</a></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200/70 pt-5">
                  <span className="g-ico !w-10 !h-10"><Mail className="h-4 w-4" aria-hidden /></span>
                  <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Email</p><a href={`mailto:${SITE.email}`} className="mt-1.5 block font-semibold text-aureole-slate hover:text-aureole-cyan break-all">{SITE.email}</a></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200/70 pt-5">
                  <span className="g-ico !w-10 !h-10"><Clock className="h-4 w-4" aria-hidden /></span>
                  <div><p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-400">Business</p><p className="mt-1.5 text-slate-600 leading-relaxed">Manufacturer &amp; Supplier of Autoclave &amp; Sterilizer in India</p></div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={SITE.phoneHref} className="btn-g">Call Now</a>
                <a href={`mailto:${SITE.email}`} className="btn-g-o">Email Us</a>
              </div>
            </div>

            <div className="mt-6 border border-slate-100 overflow-hidden bg-white">
              <iframe
                title="Aureole Process Equipment location - Malegaon MIDC, Sinnar, Nashik"
                src="https://www.google.com/maps?q=Plot+No.+B-33+Malegaon+MIDC+Sinnar+Nashik+422113&output=embed"
                className="w-full h-72 border-0 grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="px-4 py-3 border-t border-slate-100 bg-white">
                <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="text-[10px] font-black font-heading uppercase tracking-[0.16em] text-aureole-slate hover:text-aureole-cyan">Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
