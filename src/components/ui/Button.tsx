"use client";

import { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "ghost";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  id?: string;
};

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-gold)] text-[#101010] hover:bg-[var(--color-gold-warm)] font-medium tracking-[0.1em] uppercase text-xs",
  outline:
    "border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[#101010] tracking-[0.1em] uppercase text-xs",
  ghost:
    "text-[var(--color-ivory)] hover:text-[var(--color-gold)] tracking-[0.1em] uppercase text-xs underline-offset-4 hover:underline",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 px-8 py-3.5 transition-all duration-300 font-sans cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

export default function Button({
  children,
  variant = "primary",
  onClick,
  href,
  target,
  rel,
  className = "",
  type = "button",
  disabled = false,
  id,
}: ButtonProps) {
  const combinedClassName = `${baseStyles} ${styles[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={combinedClassName}
        id={id}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClassName}
      disabled={disabled}
      id={id}
    >
      {children}
    </button>
  );
}
