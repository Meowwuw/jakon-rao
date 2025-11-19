"use client";
import { motion } from "framer-motion";

const PasosContactoSection = () => {
  const pasos = [
    {
      numero: "1",
      titulo: "Recibes respuesta en 24-48h",
      descripcion:
        "Nuestro equipo revisa tu consulta y te contacta rápidamente",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      color: "from-verdeVivo to-primario-light",
    },
    {
      numero: "2",
      titulo: "Consulta personalizada",
      descripcion:
        "Conversación por WhatsApp o videollamada según tus necesidades",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      ),
      color: "from-primario-light to-primario-medium",
    },
    {
      numero: "3",
      titulo: "Confirmación de fechas y tratamiento",
      descripcion:
        "Diseñamos el programa específico para tu proceso de sanación",
      icon: (
        <svg
          className="w-8 h-8"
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
      ),
      color: "from-primario-medium to-primario-dark",
    },
    {
      numero: "4",
      titulo: "Información detallada de preparación",
      descripcion: "Recibes guías completas para prepararte adecuadamente",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
      color: "from-primario-dark to-dorado",
    },
    {
      numero: "5",
      titulo: "Pago del depósito",
      descripcion: "30% para confirmar tu reserva con total seguridad",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      color: "from-dorado to-naranja",
    },
    {
      numero: "6",
      titulo: "¡Te esperamos en Jakon Rao!",
      descripcion: "Todo listo para tu transformación en la Amazonía",
      icon: (
        <svg
          className="w-8 h-8"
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
      ),
      color: "from-naranja to-verdeVivo",
    },
  ];

  return (
   <section className="w-full bg-gradient-to-b from-white via-background/30 to-white relative overflow-hidden" style={{
        background: 'linear-gradient(to bottom, #FEFEFE 0%, #FEFCEC 100%)'
      }}>
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            ¿Qué Sigue Después de Contactarnos?
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Te guiamos paso a paso desde tu primera consulta hasta tu
            transformación en nuestro centro de medicina ancestral
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {pasos.map((paso, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative mb-8 last:mb-0"
            >
              {index < pasos.length - 1 && (
                <div className="hidden md:block absolute left-[72px] top-[140px] w-0.5 h-16 bg-gradient-to-b from-verdeVivo/50 to-transparent"></div>
              )}

              <div className="flex flex-col md:flex-row items-start md:items-center gap-6 bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-verdeVivo/20">
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-32 h-32 bg-gradient-to-br ${paso.color} rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300`}
                  >
                    <div className="text-center">
                      <div className="text-white mb-1">{paso.icon}</div>
                      <div className="text-4xl font-bold text-white">
                        {paso.numero}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-tierra mb-2">
                    {paso.titulo}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed">
                    {paso.descripcion}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="text-center mt-16"
        >
          <div className="mb-10 inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-verdeVivo/5 via-primario-dark/5 to-dorado/5 p-8 rounded-2xl shadow-xl border-2 border-verdeVivo/20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-principal rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-tierra font-semibold text-lg md:text-xl mb-1">
                  ¿Listo para Comenzar?
                </p>
                <p className="text-foreground/60 text-sm md:text-base">
                  Completa el formulario arriba para iniciar tu proceso
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PasosContactoSection;
