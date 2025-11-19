import CalendarIcon from "@/components/CalendarIcon";
import Link from "next/link";
import SacredSpaceSection from "@/components/SacredSpaceSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import { getWhatsAppLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <header
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/images/header1.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 flex flex-col items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Sanación Ancestral en el
            <br />
            Corazón de la Amazonia
          </h1>

          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Conecta con la sabiduría milenaria de la Ayahuasca en ceremonias
            tradicionales guiadas por maestros curanderos en Pucallpa.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.reserva)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg btn-gradient-principal flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <span className="flex items-center gap-3">
                <CalendarIcon className="h-5 w-5" />
                Reserva Ahora
              </span>
            </a>

            <Link
              href="/nosotros"
              className="text-lg flex items-center justify-center w-full sm:w-auto px-8 py-3 font-semibold rounded-lg border-2 border-white text-white transition-colors duration-300 hover:bg-white hover:text-[#1F451C]"
            >
              Conócenos
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 z-10 animate-bounce">
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </header>

      {/* Secciones del Home */}
      <SacredSpaceSection />
      <ServicesSection />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
