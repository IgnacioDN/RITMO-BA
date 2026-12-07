import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/Header";
import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <>
      <Header />
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <SectionHeading as="h1" className="text-3xl sm:text-4xl">
          {t("title")}
        </SectionHeading>
        <p className="mt-4 opacity-70">{t("text")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium">
          <Link href="/" className="rounded-full bg-brand-celeste px-5 py-2.5 text-[#0b1a24] transition hover:opacity-90">
            {t("back")}
          </Link>
          <Link href="/events" className="rounded-full border border-white/20 px-5 py-2.5 transition hover:border-white/50">
            {t("events")}
          </Link>
        </div>
      </main>
    </>
  );
}
