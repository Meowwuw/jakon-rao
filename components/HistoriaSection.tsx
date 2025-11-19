"use client";
import { motion } from "framer-motion";

interface FilosofiaItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const FilosofiaItem = ({ icon, title, description, index }: FilosofiaItemProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="flex items-start gap-4 group"
    >
      <div className="flex-shrink-0 w-12 h-12 bg-gradient-principal rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      
      <div className="flex-1">
        <h4 className="text-base md:text-lg font-bold text-tierra mb-1">
          {title}
        </h4>
        <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const HistoriaSection = () => {
  const filosofiaItems = [
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
        </svg>
      ),
      title: "Ceremonias Tradicionales",
      description: "Ikaros sagrados y cantos ancestrales que guían el proceso de sanación"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Conexión con la Naturaleza",
      description: "Ambiente fresco, libre y lleno de plantas medicinales"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: "Respeto a la Tradición",
      description: "Seguimos los protocolos ancestrales del pueblo Shipibo-Konibo"
    },
    {
      icon: (
        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Atención Personalizada",
      description: "Cada tratamiento se adapta según la consulta y necesidad del paciente"
    }
  ];

  return (
    <section className="w-full py-16 md:pt-24 lg:py-30 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 mb-6 bg-gradient-principal rounded-full px-6 py-3 shadow-lg">
                <span className="text-white font-bold text-sm uppercase tracking-wider">
                  Nuestra Historia
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-tierra mb-6 leading-tight">
                40 Años de Tradición y Sanación
              </h2>

              <div className="space-y-4 text-base md:text-lg text-foreground/80 leading-relaxed mb-8">
                <p>
                  Jakon Rao nació hace más de cuatro décadas en el corazón de la
                  Amazonía peruana, con la misión de preservar y compartir la
                  sabiduría ancestral de los pueblos indígenas.
                </p>
                <p>
                  Trabajamos con plantas sagradas como la Ayahuasca, siguiendo
                  protocolos ancestrales transmitidos de generación en generación,
                  siempre con el mayor respeto por la tradición y el bienestar de
                  nuestros visitantes.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8 mt-10"
            >
              <div className="flex-shrink-0 flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md border-2 border-verdeVivo/20">
                <span className="text-verdeVivo font-bold text-sm uppercase tracking-wider">
                  Nuestra Filosofía
                </span>
              </div>
              <div className="flex-1 h-0.5 bg-gradient-to-r from-verdeVivo/20 to-transparent"></div>
            </motion.div>

            <div className="space-y-5">
              {filosofiaItems.map((item, index) => (
                <FilosofiaItem
                  key={index}
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  index={index}
                />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[500px] md:h-[650px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/images/nosotros-historia.jpg"
                alt="Maloca Tradicional Jakon Rao"
                className="w-full h-full object-cover"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                <div className="text-white max-w-md">
                  <p className="text-lg md:text-xl font-semibold mb-3 leading-relaxed">
                    "La medicina de la selva es un regalo sagrado que compartimos 
                    con amor y respeto"
                  </p>
                  <p className="text-sm md:text-base text-white/80">
                    - Maestros de Jakon Rao
                  </p>
                </div>
              </div>

              <div className="absolute top-8 right-8 md:top-10 md:right-10">
                <motion.div
                  initial={{ scale: 0, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: 6 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="relative"
                >
                  <div className="w-28 h-28 md:w-32 md:h-32 bg-dorado rounded-2xl flex flex-col items-center justify-center shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                    <span className="text-white font-bold text-4xl md:text-5xl">40+</span>
                    <span className="text-white text-sm md:text-base font-semibold">Años</span>
                  </div>
                  
                  <div className="absolute inset-0 bg-white/20 rounded-2xl transform rotate-6 blur-sm"></div>
                </motion.div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-principal opacity-20 rounded-full blur-2xl"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-dorado opacity-10 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HistoriaSection;