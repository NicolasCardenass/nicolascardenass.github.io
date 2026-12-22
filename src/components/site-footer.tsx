import { ExternalLink } from "@/components/external-link";
import { format, type Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

type SiteFooterProps = { dict: Dictionary };

export function SiteFooter({ dict }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-ink mt-18 border-t-6 md:mt-28">
      <div className="page flex flex-wrap justify-between gap-x-8 gap-y-2 py-6 text-sm">
        <p>{format(dict.footer.rights, { year, name: site.name })}</p>
        <nav aria-label={dict.footer.label}>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <ExternalLink
                href={site.githubUrl}
                newTabHint={dict.common.opensInNewTab}
                className="underline"
              >
                GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink
                href={site.linkedinUrl}
                newTabHint={dict.common.opensInNewTab}
                className="underline"
              >
                LinkedIn
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="underline">
                {dict.footer.email}
              </a>
            </li>
            <li>
              <a href="#top" className="underline">
                {dict.footer.backToTop}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
