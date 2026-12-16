import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import ProductBrowser from "@/components/ProductBrowser";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Our Products",
  description: "Explore autoclaves, sterilizers, fermenters, pure steam generators and multicolumn distillation plants manufactured by Aureole Process Equipment.",
};

export default function Products() {
  return (
    <>
      <PageHead
        title="Products"
        sub="Autoclaves, sterilizers and process equipment manufactured for pharmaceutical, biotech and industrial applications."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <section className="py-16 lg:py-20 bg-white">
        <div className="wrap">
          <ProductBrowser />
        </div>
      </section>
      <CTA title="Need help selecting equipment?" sub="Tell us your application, capacity and operating conditions. We will guide you to the right solution." />
    </>
  );
}
