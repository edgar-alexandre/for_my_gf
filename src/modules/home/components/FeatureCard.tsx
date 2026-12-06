import Link from "next/link";
import type { Feature, FeatureTone } from "../features";

const tones: Record<FeatureTone, string> = {
  cherry: "bg-cherry text-white",
  butter: "bg-butter text-ink",
  lilac: "bg-lilac text-ink",
  mint: "bg-mint text-ink",
  ink: "bg-ink text-white",
};

export function FeatureCard({ href, title, description, icon: Icon, tone }: Feature) {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-4 rounded-3xl border-2 border-ink p-5 shadow-[4px_4px_0_0_var(--color-ink)] transition-transform duration-100 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none ${tones[tone]}`}
    >
      <Icon
        size={36}
        aria-hidden
        className="shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 group-active:scale-90"
      />
      <span className="space-y-0.5">
        <span className="block font-display text-xl font-bold">{title}</span>
        <span className="block text-sm opacity-90">{description}</span>
      </span>
    </Link>
  );
}
