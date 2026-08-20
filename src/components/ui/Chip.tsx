import type { ReactNode } from "react";

interface ChipProps {
  children: ReactNode;
  active?: boolean;
  icon?: ReactNode;
  className?: string;
}

export function Chip({ children, active, icon, className = "" }: ChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 ${
        active
          ? "border-md-primary/40 bg-md-primary-container/60 text-md-on-primary-container"
          : "border-md-outline-variant bg-md-surface-container text-md-on-surface-variant hover:border-md-primary/40 hover:text-md-on-surface"
      } ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
