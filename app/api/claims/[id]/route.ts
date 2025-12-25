import { NextResponse } from "next/server";
import { applyNextAction, getClaim, resubmitClaim } from "@/lib/store";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const claim = getClaim(params.id);
  if (!claim) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(claim);
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  if (body.action === "NEXT") {
    const claim = applyNextAction(params.id);
    return NextResponse.json(claim);
  }
  if (body.action === "RESUBMIT") {
    const claim = resubmitClaim(params.id, body.docs ?? []);
    return NextResponse.json(claim);
  }
  return NextResponse.json({ ok: true });
}
