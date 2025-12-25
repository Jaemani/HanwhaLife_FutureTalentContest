import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const lang = body?.lang === "ko" ? "ko" : "en";
  const response = NextResponse.json({ ok: true, lang });
  response.cookies.set("lang", lang, { path: "/", sameSite: "lax" });
  return response;
}
