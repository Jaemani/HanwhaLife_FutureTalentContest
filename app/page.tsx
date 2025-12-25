import Image from "next/image";
import Link from "next/link";
import { LanguageToggle } from "@/components/LanguageToggle";
import { t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";

export default function Home() {
  const lang = getLangFromCookies();
  return (
    <main className="min-h-screen px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="glass animate-rise rounded-2xl border border-white/60 p-10 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slateink-500">{t(lang, "home_tagline")}</p>
              <h1 className="mt-4 text-4xl font-semibold text-slateink-900 md:text-5xl">
                {t(lang, "home_title")}
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slateink-500">{t(lang, "home_subtitle")}</p>
            </div>
            <div className="flex flex-col items-end gap-4">
              <LanguageToggle lang={lang} />
              <Image src="/hanwhalife-logo.png" alt="Hanwha Life" width={140} height={36} priority />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              className="rounded-full bg-hanwha-orange px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              href="/payer"
            >
              {t(lang, "home_open_payer")}
            </Link>
            <Link
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slateink-700 transition hover:border-slate-300"
              href="/provider/new"
            >
              {t(lang, "home_submit_provider")}
            </Link>
            <Link
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slateink-700 transition hover:border-slate-300"
              href="/demo/attacks"
            >
              {t(lang, "home_attack_demo")}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
