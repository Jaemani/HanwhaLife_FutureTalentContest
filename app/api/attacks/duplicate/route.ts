import { NextResponse } from "next/server";
import { simulateDuplicate } from "@/lib/store";

export async function POST() {
  const claim = simulateDuplicate();
  return NextResponse.json(claim ?? { message: "No eligible claim" });
}
