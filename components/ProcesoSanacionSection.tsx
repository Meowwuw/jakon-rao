// components/ProcesoSanacionSection.tsx
"use client";
import { motion } from "framer-motion";
import ShibiboPattern from "./ShibiboPattern";

const ProcesoSanacionSection = () => {
  const tiposDieta = [
    {
      nombre: "Pre-dieta",
      descripcion: "Preparación inicial para limpiar el cuerpo",
      duracion: "3-5 días",
      color: "from-green-400 to-green-600"
    },
    {
      nombre: "Dieta Moderna",
      descripcion: "Adaptada a necesidades actuales",
      duracion: "6-10 días",
      color: "from-teal-400 to-teal-600"
    },
    {
      nombre: "Dieta Estricta",
      descripcion: "Mayor compromiso y restricciones",
      duracion: "15 días",
      color: "from-cyan-400 to-cyan-600"
    },
    {
      nombre: "Dieta Sagrada",
      descripcion: "Proceso profundo de sanación",
      duracion: "1 mes+",
      color: "from-blue-400 to-blue-600"
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 lg:pt-20 bg-white relative overflow-hidden">
      <ShibiboPattern
        variant="kene2"
        useGradient={true}
        opacity={0.06}
        fadeEdges={true}
        fadeDirection="both"
      />

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-7xl mx-auto">
          
          <div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 mb-6 bg-white rounded-full px-6 py-3 shadow-lg border-2 border-verdeVivo/20">
                <svg className="w-5 h-5 text-verdeVivo" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-verdeVivo font-bold text-sm uppercase tracking-wider">
                  Proceso de Sanación
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-tierra mb-6 leading-tight">
                Tu Camino de Transformación
              </h2>

              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                Después de limpiar y aliviar el cuerpo, mente y espíritu con ikaros, 
                iniciamos la dieta desde la mañana hasta las 12 PM, durante 6 o 15 días 
                según el tratamiento de cada paciente.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 bg-gradient-to-r from-verdeVivo/10 to-transparent p-4 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-principal rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-tierra">Ceremonias</p>
                    <p className="text-sm text-foreground/70">3 veces por semana</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-gradient-to-r from-primario-dark/10 to-transparent p-4 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-principal rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-tierra">Vapor</p>
                    <p className="text-sm text-foreground/70">1 vez por semana</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-gradient-to-r from-dorado/10 to-transparent p-4 rounded-xl">
                  <div className="w-12 h-12 bg-gradient-principal rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-tierra">Ikaros</p>
                    <p className="text-sm text-foreground/70">Iluminación continua de mente y cuerpo</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-tierra mb-6">
                Tipos de Dieta
              </h3>
            </motion.div>

            <div className="space-y-4">
              {tiposDieta.map((dieta, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-verdeVivo"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-bold text-tierra">
                      {dieta.nombre}
                    </h4>
                    <span className="text-sm font-semibold text-verdeVivo bg-verdeVivo/10 px-3 py-1 rounded-full">
                      {dieta.duracion}
                    </span>
                  </div>
                  <p className="text-foreground/70 leading-relaxed">
                    {dieta.descripcion}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcesoSanacionSection;