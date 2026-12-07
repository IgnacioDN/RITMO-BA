import type { Metadata } from "next";
import { Geist_Mono, MuseoModerno, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Footer } from "@/components/layout/Footer";
import "../globals.css";

const bodyFont = Plus_Jakarta_Sans({ variable: "--font-body", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const museoModerno = MuseoModerno({
  variable: "--font-museomoderno",
  subsets: ["latin"],
});

const SITE_URL = "https://ritmo-ba.vercel.app";
const SITE_DESCRIPTION = "La agenda viva de Buenos Aires: música, teatro, gastronomía y planes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ritmo BA", template: "%s | Ritmo BA" },
  description: SITE_DESCRIPTION,
  // Lo que se ve al compartir el link en LinkedIn, WhatsApp, etc.
  openGraph: {
    type: "website",
    siteName: "Ritmo BA",
    locale: "es_AR",
    title: "Ritmo BA",
    description: SITE_DESCRIPTION,
    images: [{ url: "/hero/hero-1-obelisco.jpg", alt: "El Obelisco de Buenos Aires" }],
  },
  twitter: { card: "summary_large_image" },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      className={`${bodyFont.variable} ${geistMono.variable} ${museoModerno.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider>
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}