import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const d = await req.json().catch(() => null) as Record<string, string> | null;
  if (!d?.name?.trim() || !/^\S+@\S+\.\S+$/.test(d.email ?? "") || !d.message?.trim())
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO || !ENQUIRY_FROM)
    return NextResponse.json({ error: "Email delivery is not configured on this server yet." }, { status: 503 });
  const esc = (s = "") => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]!));
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: ENQUIRY_FROM, to: [ENQUIRY_TO], reply_to: d.email, subject: `Website enquiry: ${d.product || "General"}`,
      html: `<p><b>Name:</b> ${esc(d.name)}<br><b>Company:</b> ${esc(d.company)}<br><b>Email:</b> ${esc(d.email)}<br><b>Phone:</b> ${esc(d.phone)}<br><b>Product:</b> ${esc(d.product)}</p><p>${esc(d.message).replace(/\n/g, "<br>")}</p>` }),
  });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "The email service rejected the request." }, { status: 502 });
}
