import { cookies } from "next/headers";
import type { Lang } from "@/lib/i18n";

export function getLangFromCookies(): Lang {
  const cookieStore = cookies();
  const lang = cookieStore.get("lang")?.value;
  if (lang === "ko" || lang === "en") return lang;
  return "en";
}
