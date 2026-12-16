import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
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
    <html lang="en" className={`${jakarta.variable} ${manrope.variable}`}>
      <body className="font-sans grain bg-white text-slate-600">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
