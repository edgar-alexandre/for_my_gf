import { HeartPulse } from "lucide-react";
import { ScreenHeader } from "@/core/components/layout/ScreenHeader";
import { StateForm } from "./StateForm";

export default function Estado() {
  return (
    <>
      <ScreenHeader
        icon={HeartPulse}
        title="Como estás agora?"
        subtitle="Diz-me o que sentes e o que posso fazer para te ajudar."
      />
      <StateForm />
    </>
  );
}
