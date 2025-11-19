import PageHeader from "@/components/PageHeader";
import MaestrosSection from "@/components/MaestrosSection";
import HistoriaSection from "@/components/HistoriaSection";
import InstalacionesSection from "@/components/InstalacionesSection";

export default function NosotrosPage() {
  return (
    <>
      <PageHeader
        title="Conoce Jakon Rao"
        subtitle="Más de 40 años compartiendo sabiduría ancestral"
        backgroundImage="/images/header2.jpg"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Nosotros", href: "/nosotros" },
        ]}
      />
      <HistoriaSection />
      <MaestrosSection />
      <InstalacionesSection />
    </>
  );
}
