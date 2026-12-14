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
      <PageHead title="Contact Us" sub="Get in touch for product enquiries, quotations and technical discussions." crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />
      <section className="py-16">
        <div className="wrap grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <p className="eyebrow">Send an Enquiry</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-dark md:text-3xl">Get In Touch</h2>
            <p className="mt-2 text-slate-600 mb-8">Fill in the form below and our team will respond to your requirement.</p>
            <div className="rounded-md border bg-white p-6 md:p-8 shadow-sm">
              <EnquiryForm product={searchParams.product} />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <p className="eyebrow">Contact Details</p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-brand-dark">{SITE.short}</h2>
              <p className="text-sm text-slate-500 mt-1">{SITE.name}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex gap-3">
                <div className="g-ico shrink-0 !w-10 !h-10"><MapPin className="h-4 w-4" aria-hidden /></div>
                <div><p className="font-semibold text-brand-dark">Address</p><p className="text-slate-600 mt-1 leading-relaxed">{SITE.address}</p></div>
              </div>
              <div className="flex gap-3">
                <div className="g-ico shrink-0 !w-10 !h-10"><Phone className="h-4 w-4" aria-hidden /></div>
                <div><p className="font-semibold text-brand-dark">Phone</p><a href={SITE.phoneHref} className="text-brand hover:underline mt-1 block">{SITE.phone}</a></div>
              </div>
              <div className="flex gap-3">
                <div className="g-ico shrink-0 !w-10 !h-10"><Mail className="h-4 w-4" aria-hidden /></div>
                <div><p className="font-semibold text-brand-dark">Email</p><a href={`mailto:${SITE.email}`} className="text-brand hover:underline mt-1 block break-all">{SITE.email}</a></div>
              </div>
              <div className="flex gap-3">
                <div className="g-ico shrink-0 !w-10 !h-10"><Clock className="h-4 w-4" aria-hidden /></div>
                <div><p className="font-semibold text-brand-dark">Business</p><p className="text-slate-600 mt-1">Manufacturer &amp; Supplier of Autoclave &amp; Sterilizer in India</p></div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a href={SITE.phoneHref} className="btn-g">Call Now</a>
              <a href={`${SITE.whatsapp}?text=${encodeURIComponent("Hello Aureole, I have an equipment enquiry.")}`} target="_blank" rel="noopener noreferrer" className="btn-g-o">
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>

            <div className="rounded-md overflow-hidden border shadow-sm">
              <iframe
                title="Aureole Process Equipment location - Malegaon MIDC, Sinnar, Nashik"
                src="https://www.google.com/maps?q=Plot+No.+B-33+Malegaon+MIDC+Sinnar+Nashik+422113&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="inline-block text-sm font-semibold text-brand hover:underline">Open in Google Maps →</a>
          </div>
        </div>
      </section>
    </>
  );
}
