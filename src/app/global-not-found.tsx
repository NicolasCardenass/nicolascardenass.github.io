import type { Metadata } from "next";
import { Document } from "@/components/document";
import { Mark } from "@/components/mark";
import { getDictionary, htmlLang, locales, localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

export { viewport } from "@/lib/metadata";

export const metadata: Metadata = {
  title: `${getDictionary("en").notFound.title} | ${site.name}`,
  robots: { index: false },
};

/** Served by GitHub Pages for any unknown address, so it answers in both languages. */
export default function GlobalNotFound() {
  return (
    <Document lang={htmlLang.en}>
      <header className="page py-4">
        <a href={localePath.en} aria-label={site.name} className="inline-block">
          <Mark size={40} />
        </a>
      </header>
      <main className="page pt-12 pb-18 md:pt-18">
        <h1 className="title text-2xl md:text-3xl">
          {getDictionary("en").notFound.title}
          <span lang={htmlLang.pt} className="text-muted block">
            {getDictionary("pt").notFound.title}
          </span>
        </h1>
        <div className="bus mt-6" />
        <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {locales.map((locale) => {
            const { notFound } = getDictionary(locale);
            return (
              <div key={locale} lang={htmlLang[locale]}>
                <p className="max-w-short">{notFound.text}</p>
                <a href={localePath[locale]} className="btn mt-4">
                  {notFound.backHome}
                </a>
              </div>
            );
          })}
        </div>
      </main>
    </Document>
  );
}
