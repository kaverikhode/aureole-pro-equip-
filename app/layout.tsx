import type { Metadata } from "next";
import { Poppins, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE } from "@/lib/data";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display", display: "swap" });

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
    <html lang="en" className={`${poppins.variable} ${jakarta.variable}`}>
      <body className="font-sans grain bg-white text-slate-600">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <Header />
        <main>{children}</main>
        <Footer />
        {/* Room for the floating bottom navbar */}
        <div aria-hidden className="h-24 bg-[#eaf4fb]" />
      </body>
    </html>
  );
}
