"use client";

import { useCallback, useState } from "react";
import { sendToWhatsApp } from "@/core/lib/whatsapp";

export function useWhatsAppSender() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = useCallback(async (message: string) => {
    setLoading(true);
    setError(null);
    try {
      await sendToWhatsApp(message);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não deu para enviar. Tenta outra vez.");
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return { send, loading, error };
}
