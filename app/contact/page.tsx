import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";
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
      <section className="py-14 lg:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Enquiry form</p>
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold text-brand-dark">Tell us what you need.</h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-600 max-w-xl">Share your application, product interest and any operating details. We’ll get back with a practical response.</p>
            <div className="mt-8 border border-slate-200 bg-white p-6 md:p-8">
              <EnquiryForm product={searchParams.product} />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-slate-200 bg-[#fbfcfd] p-6 sm:p-7">
              <p className="eyebrow">Contact details</p>
              <h2 className="mt-4 font-heading text-2xl font-extrabold text-brand-dark">{SITE.short}</h2>
              <p className="text-[13px] text-slate-500 mt-1">{SITE.name}</p>

              <div className="mt-8 space-y-5 text-[14px]">
                <div className="flex gap-4 border-t border-slate-200 pt-5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" aria-hidden />
                  <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Address</p><p className="mt-1.5 text-slate-700 leading-7">{SITE.address}</p></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200 pt-5">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" aria-hidden />
                  <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Phone</p><a href={SITE.phoneHref} className="mt-1.5 block font-semibold text-brand-dark hover:text-brand">{SITE.phone}</a></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200 pt-5">
                  <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" aria-hidden />
                  <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Email</p><a href={`mailto:${SITE.email}`} className="mt-1.5 block font-semibold text-brand-dark hover:text-brand break-all">{SITE.email}</a></div>
                </div>
                <div className="flex gap-4 border-t border-slate-200 pt-5">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" aria-hidden />
                  <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Business</p><p className="mt-1.5 text-slate-700 leading-7">Manufacturer &amp; Supplier of Autoclave &amp; Sterilizer in India</p></div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={SITE.phoneHref} className="btn-g">Call Now</a>
                <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Hello Aureole, I have an equipment enquiry.")}`} target="_blank" rel="noopener noreferrer" className="btn-g-o">
                  <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
                </a>
              </div>
            </div>

            <div className="mt-6 border border-slate-200 overflow-hidden bg-white">
              <iframe
                title="Aureole Process Equipment location - Malegaon MIDC, Sinnar, Nashik"
                src="https://www.google.com/maps?q=Plot+No.+B-33+Malegaon+MIDC+Sinnar+Nashik+422113&output=embed"
                className="w-full h-72 border-0 grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="px-4 py-3 border-t border-slate-200 bg-white">
                <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="text-[13px] font-semibold text-brand-dark hover:text-brand underline decoration-slate-300 underline-offset-4">Open in Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
