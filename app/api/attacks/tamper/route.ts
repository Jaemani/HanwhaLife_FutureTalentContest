import { NextResponse } from "next/server";
import { simulateTamper } from "@/lib/store";

export async function POST() {
  const claim = simulateTamper();
  return NextResponse.json(claim ?? { message: "No eligible claim" });
}
