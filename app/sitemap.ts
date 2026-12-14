import type { MetadataRoute } from "next";
import { PRODUCTS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url;
  const staticRoutes = ["", "/about", "/products", "/industries", "/infrastructure", "/quality", "/gallery", "/contact", "/blog"].map((r) => ({
    url: `${base}${r || "/"}`,
    lastModified: new Date(),
  }));
  const productRoutes = PRODUCTS.map((p) => ({ url: `${base}/products/${p.slug}`, lastModified: new Date() }));
  return [...staticRoutes, ...productRoutes];
}
