"use client";
import { motion } from "framer-motion";
import ServicesSection from "./ServicesSection";

const EnfermedadesSection = () => {
  const enfermedades = [
    { nombre: "Diabetes", duracion: "15 días", icon: "💉" },
    { nombre: "Cálculo de vesícula", duracion: "1 mes", icon: "🫀" },
    { nombre: "Cáncer", duracion: "15 días a 1 mes", icon: "🎗️" },
    { nombre: "VIH", duracion: "1 mes", icon: "🔬" },
    { nombre: "Cólicos", duracion: "1 semana", icon: "💊" },
    { nombre: "TBC", duracion: "1 mes", icon: "🫁" },
    { nombre: "Próstata", duracion: "1 mes", icon: "⚕️" },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:pt-22 bg-white relative overflow-hidden ">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
          <div className="bg-gradient-principal text-white p-8 md:p-10 rounded-3xl shadow-lg ">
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
                    <span className="font-medium">
                      2 ceremonias de Ayahuasca
                    </span>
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
                    <span className="font-medium">
                      3 baños de florecimiento
                    </span>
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
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pt-5 mb-12">
          {enfermedades.map((enfermedad, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">{enfermedad.icon}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-tierra mb-1">
                    {enfermedad.nombre}
                  </h4>
                  <p className="text-sm text-verdeVivo font-semibold">
                    {enfermedad.duracion}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnfermedadesSection;
