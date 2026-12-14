import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
export const metadata: Metadata = { title: "News & Insights", description: "Company news from Aureole Process Equipment." };
export default function Blog() {
  return (<><PageHead title="News & Insights" /><section className="py-14"><div className="wrap"><p>No articles have been published yet. Company news will appear here.</p></div></section></>);
}
