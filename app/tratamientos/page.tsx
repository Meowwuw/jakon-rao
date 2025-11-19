import PageHeader from "@/components/PageHeader";
import RutinaDiariaSection from "@/components/RutinaDiariaSection";
import ProcesoSanacionSection from "@/components/ProcesoSanacionSection";
import EnfermedadesSection from "@/components/EnfermedadesSection";
import PlantasSection from "@/components/PlantasSection";
import FAQSection from "@/components/FAQSection";

export const metadata = {
  title: "Tratamientos - Jakon Rao",
  description: "Descubre nuestros tratamientos de medicina ancestral con Ayahuasca, baños de florecimiento y plantas sagradas en el corazón de la Amazonía peruana.",
};

export default function TratamientosPage() {
  return (
    <>
      <PageHeader
        title="Nuestros Tratamientos"
        subtitle="Sanación integral con medicina ancestral amazónica"
        backgroundImage="/images/header3.jpg"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Tratamientos", href: "/tratamientos" },
        ]}
      />  
      <RutinaDiariaSection />
      <ProcesoSanacionSection />
      <EnfermedadesSection />
      <PlantasSection />
      <FAQSection />
    </>
  );
}
