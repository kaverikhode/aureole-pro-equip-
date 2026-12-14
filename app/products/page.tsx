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
        title="Our Products"
        sub="Manufacturer and supplier of autoclaves, sterilizers and process equipment for pharmaceutical and industrial applications."
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />
      <section className="py-16">
        <div className="wrap">
          <ProductBrowser />
        </div>
      </section>
      <CTA title="Need the Right Equipment?" sub="Tell us your application and requirements — our team will help you choose the right solution." />
    </>
  );
}
