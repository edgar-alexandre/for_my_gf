import { BeatingHeart } from "./BeatingHeart";
import { FeatureCard } from "./FeatureCard";
import { features } from "../features";

export default function Home() {
  return (
    <div className="space-y-8">
      <header className="space-y-2 pt-4">
        <h1 className="font-display text-5xl font-extrabold leading-none">Oi, amor</h1>
        <p className="text-base text-ink/70">Escolhe o que queres enviar-me. Chega direto ao meu WhatsApp.</p>
      </header>

      <BeatingHeart />

      <div className="space-y-4">
        {features.map((feature) => (
          <FeatureCard key={feature.href} {...feature} />
        ))}
      </div>
    </div>
  );
}
