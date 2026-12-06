import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, children }: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="block font-display text-base font-bold">
        {label}
      </label>
      {children}
      {hint && <p className="text-sm text-ink/60">{hint}</p>}
    </div>
  );
}
