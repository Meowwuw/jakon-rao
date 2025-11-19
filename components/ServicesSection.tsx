import Image from "next/image";

interface IncludedItemProps {
  children: React.ReactNode;
}

const IncludedItem = ({ children }: IncludedItemProps) => (
  <div className="flex items-start gap-3">
    <svg
      className="w-5 h-5 text-verdeVivo flex-shrink-0 mt-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2.5}
        d="M5 13l4 4L19 7"
      />
    </svg>
    <span className="text-foreground/80 text-sm leading-relaxed">
      {children}
    </span>
  </div>
);

interface TreatmentCardProps {
  theme: "verde" | "cyan" | "naranja";
  iconSrc: string;
  title: string;
  description: string;
  features: string[];
  duration: string;
}

const TreatmentCard = ({
  theme,
  iconSrc,
  title,
  description,
  features,
  duration,
}: TreatmentCardProps) => {
  const themeColors = {
    verde: {
      bg: "bg-verdeVivo/10",
      border: "border-verdeVivo",
      text: "text-verdeVivo",
      iconBg: "bg-verdeVivo",
    },
    cyan: {
      bg: "bg-primario-dark/10",
      border: "border-primario-dark",
      text: "text-primario-dark",
      iconBg: "bg-primario-dark",
    },
    naranja: {
      bg: "bg-dorado/10",
      border: "border-dorado",
      text: "text-dorado",
      iconBg: "bg-dorado",
    },
  };

  const colors = themeColors[theme];

  return (
    <div
      className={`group relative ${colors.bg} rounded-2xl border-2 ${colors.border} p-6 md:p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
    >
      <div
        className={`${colors.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
      >
        <Image src={iconSrc} alt={title} width={28} height={28} />
      </div>

      <h3 className={`text-2xl font-bold ${colors.text} mb-3`}>{title}</h3>
      <p className="text-foreground/70 text-sm mb-6 leading-relaxed">
        {description}
      </p>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <svg
              className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-foreground/80 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <div className={`pt-4 border-t ${colors.border} border-opacity-30`}>
        <div className="flex items-center gap-2">
          <svg
            className={`w-5 h-5 ${colors.text}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className={`font-semibold ${colors.text}`}>{duration}</span>
        </div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white via-background/30 to-white relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="bg-gradient-principal text-white p-8 md:p-10 rounded-3xl shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Todos los Tratamientos Incluyen:
              </h2>
              <div className="flex flex-col sm:flex-row gap-x-8 gap-y-3 text-base md:text-lg">
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  <span className="font-medium">2 ceremonias de Ayahuasca</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                  <span className="font-medium">3 baños de florecimiento</span>
                </div>
              </div>
            </div>

            <div className="text-left md:text-right flex-shrink-0">
              <div className="flex items-baseline gap-2 justify-start md:justify-end">
                <span className="text-dorado text-2xl">$</span>
                <span className="text-5xl md:text-6xl font-bold">100</span>
                <span className="text-2xl">USD</span>
              </div>
              <p className="text-white/80 text-sm mt-1">
                por día • incluye todo
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 -mt-6 relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            <IncludedItem>
              Ceremonias de Ayahuasca guiadas por maestros curanderos
            </IncludedItem>
            <IncludedItem>
              Baños de florecimiento con plantas aromáticas
            </IncludedItem>
            <IncludedItem>
              Estadía completa en habitaciones cómodas
            </IncludedItem>
            <IncludedItem>Alimentación adaptada y purificadora</IncludedItem>
            <IncludedItem>Acompañamiento espiritual y emocional</IncludedItem>
            <IncludedItem>
              Conexión directa con la naturaleza amazónica
            </IncludedItem>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TreatmentCard
            theme="verde"
            iconSrc="/images/pulse.svg"
            title="Tratamientos Específicos"
            description="Tratamientos personalizados para condiciones específicas"
            features={[
              "Diabetes, Cáncer, VIH",
              "TBC, Próstata, Cálculos",
              "Cólicos y más",
            ]}
            duration="15 días - 1 mes"
          />
          <TreatmentCard
            theme="cyan"
            iconSrc="/images/sparkle.svg"
            title="Limpieza Energética"
            description="Sanación espiritual y limpieza profunda"
            features={[
              "Renovación espiritual",
              "Liberación emocional",
              "Conexión ancestral",
            ]}
            duration="7-15 días"
          />
          <TreatmentCard
            theme="naranja"
            iconSrc="/images/heart.svg"
            title="Retiros Personalizados"
            description="Experiencias adaptadas a tus necesidades"
            features={[
              "Flexibilidad total",
              "Acompañamiento 1:1",
              "Proceso único",
            ]}
            duration="Duración flexible"
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
