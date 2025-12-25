import { NextResponse } from "next/server";
import { createClaim, listClaims } from "@/lib/store";

export async function GET() {
  return NextResponse.json(listClaims());
}

export async function POST(request: Request) {
  const body = await request.json();
  const claim = createClaim({
    providerId: body.providerId,
    amount: Number(body.amount ?? 0),
    docs: body.docs ?? []
  });
  return NextResponse.json(claim);
}
