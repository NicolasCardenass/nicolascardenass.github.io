import { ExternalLink } from "@/components/external-link";
import { SectionHeading } from "@/components/section";
import type { Dictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

type ContactProps = { dict: Dictionary };

export function Contact({ dict }: ContactProps) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page section">
      <div className="max-w-[46rem]">
        <SectionHeading id="contact-heading">{dict.contact.title}</SectionHeading>
        <p className="mt-4 mb-6 text-lg">{dict.contact.text}</p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${site.email}`} className="btn btn-fill">
            {dict.contact.sayHello}
          </a>
          <ExternalLink
            href={site.whatsappUrl}
            newTabHint={dict.common.opensInNewTab}
            className="btn"
          >
            WhatsApp
          </ExternalLink>
          <ExternalLink
            href={site.githubUrl}
            newTabHint={dict.common.opensInNewTab}
            className="btn"
          >
            GitHub
          </ExternalLink>
          <ExternalLink
            href={site.linkedinUrl}
            newTabHint={dict.common.opensInNewTab}
            className="btn"
          >
            LinkedIn
          </ExternalLink>
        </div>
        <p className="text-muted mt-4">{site.email}</p>
      </div>
    </section>
  );
}
