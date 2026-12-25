import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contato" className="py-12 md:py-24 px-4 bg-background">
      <div className="container mx-auto max-w-6xl px-0">
        <div className="text-center mb-8 md:mb-16 animate-fade-in">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Localização e Contato
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Estamos em Aracaju, prontos para atender você e sua família
          </p>
        </div>

        <div className="grid min-w-0 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Info */}
          <div className="min-w-0 space-y-4 sm:space-y-6">
            <Card className="min-w-0 p-4 sm:p-6 bg-card border-none shadow-soft">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Endereço</h3>
                  <address className="text-muted-foreground text-sm leading-relaxed not-italic mb-3">
                    R. Dep. Francisco Guedes Melo, 85 - Grageru<br />
                    Aracaju - SE, 49027-270
                  </address>
                  <Button 
                    onClick={() => window.open('https://goo.gl/maps/IBKwgmGpmoV2wBn5F', '_blank')}
                    variant="outline"
                    size="sm"
                    className="w-full h-auto min-h-10 whitespace-normal px-2 py-2"
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    Ver no Google Maps
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="min-w-0 p-4 sm:p-6 bg-gradient-to-br from-[#25D366]/10 to-[#25D366]/5 border-2 border-[#25D366]/30 shadow-lg">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground mb-2">WhatsApp</h3>
                  <p className="text-muted-foreground text-sm mb-3">
                    (79) 93300-5359
                  </p>
                  <Button 
                    onClick={() => window.open('https://api.whatsapp.com/send/?phone=5579933005359&text=' + encodeURIComponent('Olá! Vim pelo site e gostaria de marcar uma consulta.') + '&type=phone_number&app_absent=0', '_blank')}
                    className="w-full h-auto min-h-10 whitespace-normal px-2 py-2 bg-[#25D366] hover:bg-[#20BD5A] text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Falar no WhatsApp
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="min-w-0 p-4 sm:p-6 bg-card border-none shadow-soft">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground mb-1">E-mail</h3>
                  <p className="text-muted-foreground text-sm break-words">
                    tialidipsicopedagoga@gmail.com
                  </p>
                </div>
              </div>
            </Card>

            <Card className="min-w-0 p-4 sm:p-6 bg-card border-none shadow-soft">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-coral" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground mb-1">Horário de atendimento</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Segunda a Sexta: 7h às 18h<br />
                    Sábado e Domingo: Fechado
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Map */}
          <Card className="overflow-hidden border-none shadow-soft min-w-0 h-72 sm:h-96 lg:h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.6345789!2d-37.0647!3d-10.9289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x71ab26b1cf0e0e1%3A0x1!2sR.%20Dep.%20Francisco%20Guedes%20Melo%2C%2085%20-%20Grageru%2C%20Aracaju%20-%20SE%2C%2049027-270!5e0!3m2!1spt-BR!2sbr!4v1234567890123"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização Centro Tia Lidi - R. Dep. Francisco Guedes Melo, 85 - Grageru, Aracaju - SE"
            ></iframe>
          </Card>
        </div>
      </div>
    </section>
  );
};
