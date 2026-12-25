import { Button } from "@/components/ui/button";
import { Menu, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logoNovo from "@/assets/logo-novo.png";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Sobre", href: "/#sobre" },
    { label: "Especialidades", href: "/#especialidades" },
    { label: "Profissionais", href: "/#profissionais" },
    { label: "Blog", href: "/blog" },
    { label: "Contato", href: "/#contato" },
  ];

  const openWhatsApp = () => {
    window.open(
      'https://api.whatsapp.com/send/?phone=5579933005359&text=' +
        encodeURIComponent('Olá! Vim pelo site e gostaria de marcar uma consulta.') +
        '&type=phone_number&app_absent=0',
      '_blank'
    );
    setIsMenuOpen(false);
  };

  const scrollToBooking = () => {
    document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="min-w-0 flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
            <img 
              src={logoNovo} 
              alt="Centro Multidisciplinar Tia Lidi" 
              className="h-10 md:h-12 shrink-0 w-auto bg-white p-1.5 md:p-2 rounded-lg"
            />
            <span className="font-heading text-xs min-[360px]:text-sm sm:text-lg lg:text-xl font-semibold text-foreground leading-tight">
              Centro Multidisciplinar<br />Tia Lidi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              link.href.startsWith('/') && !link.href.includes('#') ? (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </a>
              )
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={openWhatsApp}
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden shrink-0 p-2 hover:bg-accent rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto py-4 border-t border-border animate-fade-in">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                link.href.startsWith('/') && !link.href.includes('#') ? (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                  >
                    {link.label}
                  </a>
                )
              ))}
              <button
                onClick={openWhatsApp}
                className="mt-2 inline-flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#19a84f] text-white font-bold px-5 py-3 rounded-xl shadow-md"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar pelo WhatsApp
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
