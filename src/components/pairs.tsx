type PairsProps = {
  items: readonly { label: string; value: string }[];
  /** `strong` makes the label the entry point of the row, as in the tech stack. */
  variant?: "muted" | "strong";
  className?: string;
};

/** Labels and values separated by lines. */
export function Pairs({ items, variant = "muted", className = "" }: PairsProps) {
  const row =
    variant === "strong"
      ? "md:grid-cols-[12rem_minmax(0,1fr)]"
      : "md:grid-cols-[9.5rem_minmax(0,1fr)]";

  return (
    <dl className={className}>
      {items.map(({ label, value }) => (
        <div key={label} className={`border-line grid border-t py-3 md:gap-4 ${row}`}>
          <dt className={variant === "strong" ? "font-strong" : "text-muted"}>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
