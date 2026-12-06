import { MessageCircleHeart } from "lucide-react";
import { ScreenHeader } from "@/core/components/layout/ScreenHeader";
import { MessageForm } from "./MessageForm";

export default function Mensagem() {
  return (
    <>
      <ScreenHeader
        icon={MessageCircleHeart}
        title="Chatear-me"
        subtitle="Esta mensagem é só para me irritar. Podes exagerar."
      />
      <MessageForm />
    </>
  );
}
