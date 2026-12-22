import { htmlLang, localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { getNavItems } from "@/lib/nav";
import { site } from "@/lib/site";
import { Mark } from "./mark";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

type SiteHeaderProps = { dict: Dictionary; locale: Locale };

export function SiteHeader({ dict, locale }: SiteHeaderProps) {
  const navItems = getNavItems(dict.nav);
  const otherLocale: Locale = locale === "en" ? "pt" : "en";

  return (
    <header id="top" className="page relative flex items-center gap-6 py-4">
      <a href="#top" aria-label={`${site.name}, ${dict.nav.home}`}>
        <Mark size={40} />
      </a>
      <nav aria-label={dict.nav.label} className="ml-auto hidden md:block">
        <ul className="flex gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="py-3 decoration-2 hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex gap-2 md:ml-0">
        <a
          href={localePath[otherLocale]}
          hrefLang={htmlLang[otherLocale]}
          lang={htmlLang[otherLocale]}
          className="tool"
        >
          <span>
            {dict.language.switchLabel}
            <span className="sr-only">, {dict.language.switchDescription}</span>
          </span>
        </a>
        <ThemeToggle labels={dict.theme} />
        <MobileNav items={navItems} labels={dict.nav} />
      </div>
    </header>
  );
}
