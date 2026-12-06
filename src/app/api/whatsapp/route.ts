import { NextResponse } from "next/server";

const MAX_LENGTH = 1500;

// O número fica só no servidor (WHATSAPP_NUMBER no .env.local), nunca no código público.
export async function POST(request: Request) {
  const number = (process.env.WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

  if (!number) {
    return NextResponse.json(
      { error: "WHATSAPP_NUMBER não está configurado no servidor." },
      { status: 500 },
    );
  }

  let body: { message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!message) {
    return NextResponse.json({ error: "A mensagem está vazia." }, { status: 400 });
  }
  if (message.length > MAX_LENGTH) {
    return NextResponse.json(
      { error: `A mensagem passa de ${MAX_LENGTH} caracteres. Encurta um bocadinho.` },
      { status: 400 },
    );
  }

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  return NextResponse.json({ url });
}
