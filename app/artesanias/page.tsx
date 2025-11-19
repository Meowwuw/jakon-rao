import PageHeader from "@/components/PageHeader";
import ArtesaniasSection from "@/components/ArtesaniasSection";

export const metadata = {
  title: "Artesanías - Jakon Rao",
  description: "Descubre las artesanías tradicionales Shipibo-Konibo: textilería, bisutería, cerámica y tallados en madera hechos a mano por maestros artesanos.",
};

export default function ArtesaniasPage() {
  return (
    <>
      <PageHeader
        title="Artesanías Tradicionales"
        subtitle="Arte ancestral Shipibo-Konibo hecho a mano con amor y dedicación"
        backgroundImage="/images/header4.jpg"
        breadcrumbs={[
          { label: "Inicio", href: "/" },
          { label: "Artesanías", href: "/artesanias" },
        ]}
      />

      <ArtesaniasSection />
    </>
  );
}
