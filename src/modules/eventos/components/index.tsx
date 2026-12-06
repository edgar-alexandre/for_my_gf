import { CalendarHeart } from "lucide-react";
import { ScreenHeader } from "@/core/components/layout/ScreenHeader";
import { EventForm } from "./EventForm";

export default function Eventos() {
  return (
    <>
      <ScreenHeader
        icon={CalendarHeart}
        title="Vamos marcar?"
        subtitle="Escolhe o que queres fazer comigo e quando."
      />
      <EventForm />
    </>
  );
}
