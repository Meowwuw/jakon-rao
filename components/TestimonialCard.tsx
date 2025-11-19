import Image from "next/image";

interface TestimonialCardProps {
  nombre: string;
  tratamiento: string;
  calificacion: number;
  testimonio: string;
  imagen: string;
  fecha: string;
  pais: string;
  colorBorde: "verde" | "cyan" | "gray";
}

const TestimonialCard = ({
  nombre,
  tratamiento,
  calificacion,
  testimonio,
  imagen,
  fecha,
  pais,
  colorBorde,
}: TestimonialCardProps) => {
  const borderColors = {
    verde: "border-verdeVivo",
    cyan: "border-primario-dark",
    gray: "border-gray-300",
  };

  const bgColors = {
    verde: "bg-verdeVivo/5",
    cyan: "bg-primario-dark/5",
    gray: "bg-gray-50",
  };

  const accentColors = {
    verde: "text-verdeVivo",
    cyan: "text-primario-dark",
    gray: "text-gray-600",
  };

  return (
    <div className="group relative h-full w-full">
      <div
        className={`absolute -inset-1 ${bgColors[colorBorde]} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`}
      ></div>

      <div
        className={`relative bg-white rounded-2xl md:rounded-3xl p-5 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 ${borderColors[colorBorde]} flex flex-col h-full`}
      >
        <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6 relative z-10">
          <div className="relative flex-shrink-0">
            <div
              className={`absolute inset-0 ${bgColors[colorBorde]} rounded-full blur-md opacity-50`}
            ></div>
            <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden ring-2 md:ring-4 ring-white shadow-md">
              <Image
                src={imagen}
                alt={nombre}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 56px, 64px"
              />
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-base md:text-lg font-bold text-tierra truncate">
              {nombre}
            </h3>

            <div className="flex items-center gap-1.5 text-xs text-foreground/50 mb-2">
              <svg
                className="w-3 h-3 flex-shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="truncate">{pais}</span>
            </div>

            <div className="flex gap-0.5">
              {[...Array(calificacion)].map((_, index) => (
                <svg
                  key={index}
                  className="w-3.5 h-3.5 md:w-4 md:h-4 text-dorado fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`inline-block mb-3 md:mb-4 px-2.5 md:px-3 py-1 rounded-full text-xs font-semibold ${accentColors[colorBorde]} ${bgColors[colorBorde]} w-fit max-w-full`}
        >
          <span className="truncate block">{tratamiento}</span>
        </div>

        <p className="text-foreground/70 leading-relaxed text-xs md:text-sm mb-4 md:mb-6 flex-grow">
          "{testimonio}"
        </p>

        <div className="pt-3 md:pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 md:gap-2 text-xs text-foreground/40">
            <svg
              className="w-3 h-3 md:w-3.5 md:h-3.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="truncate">{fecha}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
