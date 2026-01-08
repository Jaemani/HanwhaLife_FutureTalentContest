import Link from "next/link";
import { ProviderForm } from "@/components/ProviderForm";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ClaimProcessSteps } from "@/components/ClaimProcessSteps";
import { t } from "@/lib/i18n";
import { getLangFromCookies } from "@/lib/i18n-server";

export default function ProviderNew() {
  const lang = getLangFromCookies();
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slateink-500">{t(lang, "provider_tagline")}</p>
            <h1 className="mt-2 text-3xl font-semibold text-slateink-900">{t(lang, "provider_new_title")}</h1>
          </div>
          <div className="flex items-center gap-3">
            <LanguageToggle lang={lang} />
            <Link
              href="/payer"
              className="rounded-full border border-slate-200 px-5 py-2 text-xs font-semibold text-slateink-700 transition hover:border-slate-300"
            >
              {t(lang, "provider_payer_dashboard")}
            </Link>
          </div>
        </header>

        <ClaimProcessSteps lang={lang} />
        <ProviderForm lang={lang} />
      </div>
    </main>
  );
}
