"use client";

import { HeartPulse } from "lucide-react";
import { useState } from "react";
import { Button } from "@/core/components/ui/Button";
import { ChipGroup } from "@/core/components/ui/ChipGroup";
import { FormError } from "@/core/components/ui/FormError";
import { TextArea } from "@/core/components/ui/TextArea";
import { useWhatsAppSender } from "@/core/hooks/useWhatsAppSender";
import { intensities, moods } from "../data";

export function StateForm() {
  const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
  const [intensity, setIntensity] = useState<string[]>(["3"]);
  const [description, setDescription] = useState("");
  const [need, setNeed] = useState("");
  const { send, loading, error } = useWhatsAppSender();

  function handleSubmit() {
    const intensityText = intensities.find((i) => i.value === intensity[0])?.label;

    const lines = [
      "*Como estou agora*",
      "",
      `*Sinto:* ${selectedMoods.join(", ")}`,
      intensityText ? `*Intensidade:* ${intensityText}` : "",
      description.trim() ? `*O que se passa:* ${description.trim()}` : "",
      need.trim() ? `*O que precisas de fazer por mim:* ${need.trim()}` : "",
    ];

    send(lines.filter((line, i) => line !== "" || i === 1).join("\n"));
  }

  return (
    <div className="space-y-6">
      <ChipGroup
        legend="O que estás a sentir? (podes escolher vários)"
        options={moods}
        value={selectedMoods}
        onChange={setSelectedMoods}
        multiple
      />
      <ChipGroup legend="Com que força?" options={intensities} value={intensity} onChange={setIntensity} />
      <TextArea
        label="O que se passa?"
        placeholder="Conta-me como foi o teu dia, o que te fez sentir assim..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={600}
      />
      <TextArea
        label="O que preciso de fazer por ti?"
        placeholder="Um abraço, uma chamada, uma desculpa, um mimo..."
        value={need}
        onChange={(e) => setNeed(e.target.value)}
        rows={3}
        maxLength={400}
      />
      <FormError message={error} />
      <Button icon={HeartPulse} onClick={handleSubmit} loading={loading} disabled={selectedMoods.length === 0}>
        Enviar como me sinto
      </Button>
    </div>
  );
}
