import { MessageCircle, Clock, ShieldCheck, HeartHandshake } from "lucide-react";

const WHATSAPP_URL =
  "https://api.whatsapp.com/send/?phone=5579933005359&text=" +
  encodeURIComponent("Olá! Vim pelo site e gostaria de marcar uma consulta.") +
  "&type=phone_number&app_absent=0";

const perks = [
  { icon: Clock, text: "Resposta rápida no WhatsApp" },
  { icon: ShieldCheck, text: "Sem compromisso" },
  { icon: HeartHandshake, text: "Atendimento humanizado" },
];

export const Booking = () => {
  const openWhatsApp = () => window.open(WHATSAPP_URL, "_blank");

  return (
    <section id="agendamento" className="py-14 md:py-24 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-3xl px-0 text-center">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Vamos cuidar do desenvolvimento do seu filho juntos? 💛
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
          Fale agora com nossa equipe pelo WhatsApp e agende uma visita sem compromisso.
        </p>

        <button
          onClick={openWhatsApp}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] active:bg-[#19a84f] text-white text-base sm:text-xl md:text-2xl font-bold px-6 sm:px-12 py-5 md:py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all sm:hover:scale-105"
        >
          <MessageCircle className="w-6 h-6 md:w-8 md:h-8 shrink-0" />
          Agendar pelo WhatsApp
        </button>

        <p className="mt-4 text-sm text-muted-foreground">(79) 93300-5359</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {perks.map((p) => (
            <div
              key={p.text}
              className="flex items-center justify-center gap-2 bg-card rounded-xl px-4 py-3 shadow-soft text-sm text-foreground"
            >
              <p.icon className="w-5 h-5 text-primary shrink-0" />
              {p.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
