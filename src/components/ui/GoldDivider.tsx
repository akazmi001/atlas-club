type GoldDividerProps = {
  className?: string;
  centered?: boolean;
};

export default function GoldDivider({ className = "", centered = false }: GoldDividerProps) {
  return (
    <span
      className={`gold-divider ${centered ? "mx-auto" : ""} ${className}`}
      aria-hidden="true"
    />
  );
}
