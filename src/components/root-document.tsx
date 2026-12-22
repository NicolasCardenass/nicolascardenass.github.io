import type { ReactNode } from "react";
import { getDictionary, htmlLang, type Locale } from "@/lib/i18n";
import { Document } from "./document";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

type RootDocumentProps = {
  locale: Locale;
  children: ReactNode;
};

/** HTML shell shared by the root layout of every locale. */
export function RootDocument({ locale, children }: RootDocumentProps) {
  const dict = getDictionary(locale);

  return (
    <Document lang={htmlLang[locale]}>
      <a
        href="#main"
        className="bg-ink text-on-fill sr-only px-4 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-(--gutter) focus:z-20"
      >
        {dict.common.skipToContent}
      </a>
      <SiteHeader dict={dict} locale={locale} />
      <main id="main">{children}</main>
      <SiteFooter dict={dict} />
    </Document>
  );
}
