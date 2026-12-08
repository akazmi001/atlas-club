type SectionLabelProps = {
  children: string;
  className?: string;
  centered?: boolean;
};

export default function SectionLabel({ children, className = "", centered = false }: SectionLabelProps) {
  return (
    <p
      className={`text-xs tracking-[0.25em] uppercase font-sans font-medium text-[var(--color-gold)] mb-4 ${centered ? "text-center" : ""} ${className}`}
    >
      {children}
    </p>
  );
}
