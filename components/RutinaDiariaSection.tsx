"use client";
import { motion } from "framer-motion";

const RutinaDiariaSection = () => {
  const horarios = [
    {
      hora: "8:00 AM",
      actividad: "Desayuno",
      descripcion: "Alimentación nutritiva adaptada a tu dieta",
      icon: "/images/desayuno.svg",
    },
    {
      hora: "9:00 AM",
      actividad: "Bienvenida y Reconocimiento",
      descripcion:
        "Tour del albergue, presentación de maestros, consulta individual",
      icon: "/images/bienvenida.svg",
      items: [
        "Reconocimiento del albergue Jakon Rao",
        "Presentación de los maestros",
        "Reconocimiento de las plantas",
        "Consulta individual de cada paciente",
      ],
    },
    {
      hora: "12:00 PM",
      actividad: "Almuerzo",
      descripcion: "Comida principal según dieta prescrita",
      icon: "/images/ensalada.svg",
    },
    {
      hora: "3:00 PM",
      actividad: "Baño con Plantas y Dieta",
      descripcion: "Baño medicinal y preparación para la noche",
      icon: "/images/baño.svg",
    },
    {
      hora: "9:00 PM",
      actividad: "Ceremonia con los Maestros",
      descripcion: "Ceremonia sagrada de Ayahuasca",
      icon: "/images/star.svg",
    },
    {
      hora: "Día Siguiente",
      actividad: "Curación Post-Ceremonia",
      descripcion: "Integración y seguimiento personalizado",
      icon: "/images/ceremonia.svg",
    },
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:py-22 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Un Día en Jakon Rao
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Estructura diseñada para maximizar tu proceso de sanación
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {horarios.map((horario, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-20 pb-12 last:pb-0"
            >
              {index < horarios.length - 1 && (
                <div className="absolute left-8 top-16 w-0.5 h-full bg-gradient-to-b from-verdeVivo to-primario-dark"></div>
              )}

              <div className="absolute left-0 top-0 w-16 h-16 bg-gradient-principal rounded-full flex items-center justify-center shadow-lg p-3">
                <img
                  src={horario.icon}
                  alt={horario.actividad}
                  className="w-full h-full object-contain filter brightness-0 invert" 
                />
              </div>

              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex flex-wrap items-baseline gap-3 mb-3">
                  <span className="text-verdeVivo font-bold text-lg">
                    {horario.hora}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-tierra">
                    {horario.actividad}
                  </h3>
                </div>
                <p className="text-foreground/70 leading-relaxed mb-3">
                  {horario.descripcion}
                </p>

                {horario.items && (
                  <ul className="space-y-2 mt-4">
                    {horario.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground/70"
                      >
                        <span className="text-verdeVivo mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RutinaDiariaSection;
