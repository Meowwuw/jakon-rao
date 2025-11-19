import Image from "next/image";
import ShibiboPattern from "./ShibiboPattern";

interface FeatureItemProps {
  iconSrc: string;
  title: string;
  children: React.ReactNode;
}

const FeatureItem = ({ iconSrc, title, children }: FeatureItemProps) => (
  <div className="flex gap-4 items-start">
    <div className="w-12 h-12 flex-shrink-0 bg-gradient-principal rounded-lg flex items-center justify-center shadow-md">
      <Image src={iconSrc} alt={title} width={24} height={24} />
    </div>
    <div>
      <h3 className="font-bold text-lg text-tierra mb-1">{title}</h3>
      <p className="text-foreground/70 text-sm">{children}</p>
    </div>
  </div>
);

const SacredSpaceSection = () => {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <ShibiboPattern
        variant="kene2"
        useGradient={true}
        opacity={0.06}
        fadeEdges={true}
        fadeDirection="bottom" 
      />

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-24 items-center max-w-7xl mx-auto">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl md:text-5xl font-bold text-tierra leading-tight">
              Un Espacio Sagrado de Sanación
            </h2>

            <div className="text-lg text-foreground/80 space-y-4">
              <p>
                En Jakon Rao, honramos la sabiduría ancestral de los pueblos
                indígenas amazónicos. Nuestro centro de sanación se encuentra en
                el corazón de Yarinacocha, donde la naturaleza y la tradición se
                unen para ofrecer una experiencia transformadora.
              </p>
              <p>
                Bajo la guía de maestros curanderos experimentados, trabajamos
                con plantas sagradas, creando un espacio seguro y sagrado para
                la sanación física, emocional y espiritual.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              <FeatureItem
                iconSrc="/images/leaf.svg"
                title="Tradición Ancestral"
              >
                Respetamos y preservamos los conocimientos milenarios de la
                medicina amazónica
              </FeatureItem>
              <FeatureItem
                iconSrc="/images/heart.svg"
                title="Sanación Holística"
              >
                Abordamos la sanación desde el cuerpo, mente y espíritu de
                manera integral
              </FeatureItem>
              <FeatureItem
                iconSrc="/images/people.svg"
                title="Acompañamiento Sagrado"
              >
                Nuestros maestros curanderos te guían con amor y sabiduría
                ancestral
              </FeatureItem>
            </div>
          </div>

          <div className="relative w-full max-w-lg mx-auto lg:max-w-none lg:mx-0 h-[500px] sm:h-[600px] lg:h-[650px]">
            <div className="absolute inset-2 sm:inset-4 bg-gradient-principal rounded-3xl transform rotate-3 shadow-lg"></div>

            <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/ayahuasca.jpeg"
                alt="Planta sagrada en el centro Jakon Rao"
                fill
                className="object-cover object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
              />
            </div>

            <div className="absolute bottom-0 right-0 sm:bottom-2 sm:right-2 w-24 h-24 sm:w-28 sm:h-28 bg-dorado rounded-full flex flex-col items-center justify-center text-center shadow-xl z-10">
              <span className="font-bold text-2xl sm:text-3xl text-white">
                40+
              </span>
              <span className="text-xs sm:text-sm text-white">Años</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SacredSpaceSection;
