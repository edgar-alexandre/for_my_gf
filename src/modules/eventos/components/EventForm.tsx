"use client";

import { CalendarHeart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/core/components/ui/Button";
import { ChipGroup } from "@/core/components/ui/ChipGroup";
import { FormError } from "@/core/components/ui/FormError";
import { Input } from "@/core/components/ui/Input";
import { TextArea } from "@/core/components/ui/TextArea";
import { useWhatsAppSender } from "@/core/hooks/useWhatsAppSender";
import { eventTypes } from "../data";

function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export function EventForm() {
  const [selected, setSelected] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [details, setDetails] = useState("");
  const { send, loading, error } = useWhatsAppSender();

  function handleSubmit() {
    const type = eventTypes.find((t) => t.value === selected[0]);
    const when = date
      ? `${formatDate(date)}${time ? ` às ${time}` : ""}`
      : "Quando tu puderes";

    const lines = [
      "*Convite para ti*",
      "",
      `*O que:* ${type?.label ?? selected[0]}`,
      `*Quando:* ${when}`,
      details.trim() ? `*Detalhes:* ${details.trim()}` : "",
    ];

    send(lines.filter((line) => line !== "").join("\n"));
  }

  return (
    <div className="space-y-6">
      <ChipGroup legend="O que queres fazer comigo?" options={eventTypes} value={selected} onChange={setSelected} />
      <div className="grid grid-cols-2 gap-3">
        <Input label="Dia" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <Input label="Hora" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <TextArea
        label="Detalhes"
        hint="Opcional. Local, filme, jogo, regras do quiz..."
        placeholder="Já tens algum plano em mente?"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows={3}
        maxLength={400}
      />
      <FormError message={error} />
      <Button icon={CalendarHeart} onClick={handleSubmit} loading={loading} disabled={selected.length === 0}>
        Enviar convite
      </Button>
    </div>
  );
}
