import PageHeader from "@/components/PageHeader";
import ContactoFormSection from "@/components/ContactoFormSection";
import PasosContactoSection from "@/components/PasosContactoSection";
import ServicesSection from "@/components/ServicesSection";
export const metadata = {
  title: "Contacto - Jakon Rao",
  description: "Ponte en contacto con nosotros para reservar tu retiro de medicina ancestral o resolver cualquier consulta. Disponibles 24/7 por WhatsApp.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        title="Contáctanos"
        subtitle="Estamos aquí para guiarte en tu camino de sanación"
        backgroundImage="/images/header5.jpg"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Contacto", href: "/contacto" },
        ]}
      />

      <ContactoFormSection />
      <PasosContactoSection />
    </>
  );
}