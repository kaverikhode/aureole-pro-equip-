"use client";
import { useState } from "react";
import { PRODUCTS, SITE } from "@/lib/data";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function EnquiryForm({ product = "" }: { product?: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail">("idle");
  const [failMsg, setFailMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const err: Errors = {};
    if (!d.name?.trim()) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email ?? "")) err.email = "Please enter a valid email address.";
    if (!d.message?.trim()) err.message = "Please enter a message.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setState("sending");
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setState("ok"); form.reset(); }
      else { setFailMsg(j.error ?? "Could not send your enquiry."); setState("fail"); }
    } catch {
      setFailMsg("Network error."); setState("fail");
    }
  }

  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}`;
  const L = "mb-2 block text-[10px] font-black font-heading uppercase tracking-[0.18em] text-slate-500";
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={L} htmlFor="name">Name *</label>
          <input id="name" name="name" className="field" aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1.5 text-[13px] text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label className={L} htmlFor="company">Company</label>
          <input id="company" name="company" className="field" />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={L} htmlFor="email">Email *</label>
          <input id="email" name="email" type="email" className="field" aria-invalid={!!errors.email} />
          {errors.email && <p className="mt-1.5 text-[13px] text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label className={L} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" className="field" />
        </div>
      </div>
      <div>
        <label className={L} htmlFor="product">Product of Interest</label>
        <select id="product" name="product" className="field" defaultValue={PRODUCTS.find((p) => p.slug === product)?.name ?? ""}>
          <option value="">Select a product</option>
          {PRODUCTS.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
        </select>
      </div>
      <div>
        <label className={L} htmlFor="message">Requirement / Message *</label>
        <textarea id="message" name="message" rows={5} className="field resize-y" aria-invalid={!!errors.message} placeholder="Application, capacity, media, or any specific requirement..." />
        {errors.message && <p className="mt-1.5 text-[13px] text-red-700">{errors.message}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <button className="btn-g" disabled={state === "sending"}>{state === "sending" ? "Sending..." : "Send Enquiry"} </button>
        <p className="text-[12px] text-slate-500">We usually respond within 1 business day.</p>
      </div>
      <div role="status" aria-live="polite">
        {state === "ok" && <p className="bg-aureole-surface border border-aureole-cyan/20 p-4 text-[14px] text-aureole-deep">Thank you. Your enquiry has been sent and our team will be in touch.</p>}
        {state === "fail" && <p className="bg-red-50 border border-red-200 p-4 text-[14px] text-red-800">{failMsg} Please <a className="underline font-semibold" href={mail}>email us directly</a> or call <a className="underline font-semibold" href={SITE.phoneHref}>{SITE.phone}</a>.</p>}
      </div>
    </form>
  );
}
