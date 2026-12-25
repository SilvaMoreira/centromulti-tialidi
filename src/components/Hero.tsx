import { Button } from "@/components/ui/button";
import { Heart, ArrowRight, MessageCircle } from "lucide-react";

export const Hero = () => {
  const openWhatsApp = () => {
    window.open(
      'https://api.whatsapp.com/send/?phone=5579933005359&text=' +
        encodeURIComponent('Olá! Vim pelo site e gostaria de marcar uma consulta.') +
        '&type=phone_number&app_absent=0',
      '_blank'
    );
  };

  const scrollToBooking = () => {
    document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20 px-4 py-14 md:py-24">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNGQkUxODYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container mx-auto max-w-6xl px-0 relative z-10">
        <div className="text-center space-y-6 md:space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-coral/20 text-coral-foreground px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium animate-scale-in">
            <Heart className="w-4 h-4 fill-coral" />
            <span>Volta às aulas com acolhimento</span>
          </div>

          <h1 className="font-heading text-[1.75rem] min-[390px]:text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
            Seu filho está com dificuldades na escola?<br />
            <span className="bg-gradient-to-r from-primary via-coral to-accent bg-clip-text text-transparent">
              Entenda como podemos ajudar.
            </span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Aprender, se comunicar e lidar com as emoções faz parte do desenvolvimento infantil. Nesta volta às aulas, conte com nossa equipe de psicopedagogia, psicologia infantil e fonoaudiologia em Aracaju.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={openWhatsApp}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] active:bg-[#19a84f] text-white text-base sm:text-lg md:text-xl font-bold px-4 sm:px-8 py-5 rounded-2xl shadow-xl transition-all sm:hover:scale-105"
            >
              <MessageCircle className="w-6 h-6 md:w-7 md:h-7 shrink-0" />
              Agendar pelo WhatsApp
              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={scrollToBooking}>
              Conheça nossa equipe
            </Button>
          </div>

          <p className="text-sm text-muted-foreground -mt-2">
            Tem dúvidas sobre qual atendimento procurar? Converse com nossa equipe pelo WhatsApp · (79) 93300-5359
          </p>

          <div className="pt-8 md:pt-12 grid grid-cols-3 gap-3 md:gap-6 max-w-3xl mx-auto">
            {[
              { number: "10+", label: "Anos de experiência" },
              { number: "500+", label: "Famílias atendidas" },
              { number: "3", label: "Especialidades integradas" }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="bg-card/80 backdrop-blur-sm rounded-2xl p-3 md:p-6 shadow-soft animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="font-heading text-xl md:text-3xl font-bold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-[11px] md:text-sm text-muted-foreground leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-secondary/30 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
    </section>
  );
};
