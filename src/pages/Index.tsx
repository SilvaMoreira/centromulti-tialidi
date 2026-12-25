import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Professionals } from "@/components/Professionals";
import { Testimonials } from "@/components/Testimonials";
import { BlogPreview } from "@/components/BlogPreview";
import { FAQ } from "@/components/FAQ";
import { Booking } from "@/components/Booking";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen mobile-whatsapp-space">
      <Header />
      <Hero />
      <About />
      <Services />
      <Professionals />
      <Testimonials />
      <BlogPreview />
      <FAQ />
      <Booking />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
