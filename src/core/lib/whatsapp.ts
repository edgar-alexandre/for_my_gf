export async function sendToWhatsApp(message: string): Promise<void> {
  const response = await fetch("/api/whatsapp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  const data = (await response.json().catch(() => ({}))) as {
    url?: string;
    error?: string;
  };

  if (!response.ok || !data.url) {
    throw new Error(data.error ?? "Não deu para enviar. Tenta outra vez.");
  }

  window.location.href = data.url;
}
