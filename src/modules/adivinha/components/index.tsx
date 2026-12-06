import { Sparkles } from "lucide-react";
import { ScreenHeader } from "@/core/components/layout/ScreenHeader";
import { GuessForm } from "./GuessForm";

export default function Adivinha() {
  return (
    <>
      <ScreenHeader
        icon={Sparkles}
        title="Adivinha o que faço"
        subtitle="Escolhe o teu palpite e eu digo se acertaste."
      />
      <GuessForm />
    </>
  );
}
