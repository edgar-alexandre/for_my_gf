import type { LucideIcon } from "lucide-react";
import Link from "next/link";

interface ScreenHeaderProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export function ScreenHeader({ title, subtitle, icon: Icon }: ScreenHeaderProps) {
  return (
    <header className="mb-6 space-y-3">
      <Link href="/home" className="inline-block text-sm font-semibold underline-offset-4 hover:underline">
        ‹ Voltar
      </Link>
      <h1 className="flex items-center gap-2 font-display text-4xl font-extrabold leading-tight">
        <Icon size={32} className="shrink-0 text-cherry" aria-hidden />
        {title}
      </h1>
      <p className="text-base text-ink/70">{subtitle}</p>
    </header>
  );
}