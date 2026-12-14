import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Autoclave & Pharmaceutical Process Equipment Manufacturer in India | Aureole Process Equipment", template: "%s | Aureole Process Equipment" },
  description: "Aureole Process Equipment Pvt. Ltd. manufactures vertical and horizontal autoclaves, sterilizers, fermenters, pure steam generators and multicolumn distillation plants in Nashik, India.",
  openGraph: { type: "website", siteName: SITE.name, title: "Aureole Process Equipment Pvt. Ltd.", description: "Manufacturer and supplier of autoclaves, sterilizers and pharmaceutical process equipment in Nashik, India." },
};

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  logo: "https://aureoleproequip.com/images/logo.png",
  address: { "@type": "PostalAddress", streetAddress: "Plot no. B-33, Malegaon MIDC, Sinnar", addressLocality: "Nashik", postalCode: "422113", addressRegion: "Maharashtra", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          href={`${SITE.whatsapp}?text=${encodeURIComponent("Hello Aureole, I have an equipment enquiry.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </body>
    </html>
  );
}
