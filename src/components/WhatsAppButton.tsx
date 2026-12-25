import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const WhatsAppButton = () => {
  const whatsappNumber = "5579933005359";
  const message = "Olá! Vim pelo site e gostaria de marcar uma consulta.";

  const handleClick = () => {
    window.open(
      `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`,
      "_blank"
    );
  };

  return (
    <>
      {/* Barra fixa no mobile */}
      <button
        onClick={handleClick}
        className="md:hidden fixed bottom-0 inset-x-0 z-50 flex items-center justify-center gap-3 bg-[#25D366] active:bg-[#19a84f] text-white text-base sm:text-lg font-bold px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-2xl"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 shrink-0" />
        Agendar pelo WhatsApp
      </button>

      {/* Botão flutuante no desktop */}
      <Button
        onClick={handleClick}
        size="lg"
        className="hidden md:flex fixed bottom-6 right-6 z-50 rounded-full h-16 px-6 gap-2 shadow-2xl transition-all hover:scale-105 bg-[#25D366] hover:bg-[#20BD5A] text-white border-none"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="font-bold">WhatsApp</span>
      </Button>
    </>
  );
};
