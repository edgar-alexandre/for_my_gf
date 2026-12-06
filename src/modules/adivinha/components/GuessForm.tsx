"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/core/components/ui/Button";
import { ChipGroup } from "@/core/components/ui/ChipGroup";
import { FormError } from "@/core/components/ui/FormError";
import { Input } from "@/core/components/ui/Input";
import { useWhatsAppSender } from "@/core/hooks/useWhatsAppSender";
import { OTHER_VALUE, activities } from "../data";

export function GuessForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState("");
  const [reason, setReason] = useState("");
  const { send, loading, error } = useWhatsAppSender();

  const choice = selected[0];
  const isOther = choice === OTHER_VALUE;
  const guess = isOther ? custom.trim() : choice;

  function handleSubmit() {
    const lines = [
      "*Adivinha*",
      "",
      `Acho que estás... *${guess.toLowerCase()}*`,
      reason.trim() ? `*Porque:* ${reason.trim()}` : "",
      "",
      "Acertei?",
    ];
    send(lines.filter((line, i) => line !== "" || i === 1 || i === 4).join("\n"));
  }

  return (
    <div className="space-y-6">
      <ChipGroup legend="O que achas que estou a fazer?" options={activities} value={selected} onChange={setSelected} />
      {isOther && (
        <Input
          label="Então o quê?"
          placeholder="A fazer o quê..."
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          maxLength={80}
        />
      )}
      <Input
        label="Porque achas isso?"
        hint="Opcional"
        placeholder="Foi o instinto de namorada?"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        maxLength={200}
      />
      <FormError message={error} />
      <Button icon={Sparkles} onClick={handleSubmit} loading={loading} disabled={!guess}>
        Enviar palpite
      </Button>
    </div>
  );
}
