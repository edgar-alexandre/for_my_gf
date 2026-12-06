"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/core/components/ui/Button";
import { FormError } from "@/core/components/ui/FormError";
import { TextArea } from "@/core/components/ui/TextArea";
import { useWhatsAppSender } from "@/core/hooks/useWhatsAppSender";
import { QuickMessages } from "./QuickMessages";

export function MessageForm() {
  const [text, setText] = useState("");
  const { send, loading, error } = useWhatsAppSender();

  function handleSubmit() {
    send(`*Mensagem para te chatear*\n\n${text.trim()}`);
  }

  return (
    <div className="space-y-6">
      <QuickMessages onPick={setText} />
      <TextArea
        label="A tua mensagem"
        placeholder="Escreve aqui o que quiseres..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={500}
      />
      <FormError message={error} />
      <Button icon={Send} onClick={handleSubmit} loading={loading} disabled={!text.trim()}>
        Chatear
      </Button>
    </div>
  );
}
