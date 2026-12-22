import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

/** Page section and anchor target for the header nav. The heading sits beside the content. */
export function Section({ id, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="page section grid gap-x-12 gap-y-6 lg:grid-cols-[17rem_minmax(0,1fr)]"
    >
      <SectionHeading id={headingId}>{title}</SectionHeading>
      <div>{children}</div>
    </section>
  );
}

export function SectionHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="title text-[1.75rem] md:text-2xl">
      {children}
    </h2>
  );
}
