"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import ShibiboPattern from "./ShibiboPattern";
import GaleriaModal from "./GaleriaModal";
import artesaniasData from "@/data/artesanias.json";
import { getWhatsAppLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";


const ArtesaniasSection = () => {
  const { categorias } = artesaniasData;
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCategoria, setSelectedCategoria] = useState<any>(null);

  const openGaleria = (categoria: any) => {
    setSelectedCategoria(categoria);
    setModalOpen(true);
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "naranja":
        return {
          badge: "bg-naranja",
          border: "border-naranja/30",
          hoverBorder: "hover:border-naranja",
          tag: "bg-naranja/10 text-naranja border-naranja/20",
          icon: "text-naranja",
          button:
            "bg-gradient-to-r from-naranja to-dorado hover:from-naranja/90 hover:to-dorado/90",
        };
      case "dorado":
        return {
          badge: "bg-dorado",
          border: "border-dorado/30",
          hoverBorder: "hover:border-dorado",
          tag: "bg-dorado/10 text-dorado border-dorado/20",
          icon: "text-dorado",
          button:
            "bg-gradient-to-r from-dorado to-dorado-claro hover:from-dorado/90 hover:to-dorado-claro/90",
        };
      case "doradoClaro":
        return {
          badge: "bg-dorado-claro",
          border: "border-dorado-claro/30",
          hoverBorder: "hover:border-dorado-claro",
          tag: "bg-dorado-claro/10 text-dorado-claro border-dorado-claro/20",
          icon: "text-dorado-claro",
          button:
            "bg-gradient-to-r from-dorado-claro to-naranja hover:from-dorado-claro/90 hover:to-naranja/90",
        };
      default:
        return {
          badge: "bg-naranja",
          border: "border-naranja/30",
          hoverBorder: "hover:border-naranja",
          tag: "bg-naranja/10 text-naranja border-naranja/20",
          icon: "text-naranja",
          button:
            "bg-gradient-to-r from-naranja to-dorado hover:from-naranja/90 hover:to-dorado/90",
        };
    }
  };

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <ShibiboPattern
        variant="kene2"
        useGradient={true}
        gradientType="naranja"
        opacity={0.08}
        fadeEdges={true}
        fadeDirection="both"
      />

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 bg-gradient-to-r from-naranja/10 via-dorado/10 to-dorado-claro/10 rounded-full px-6 py-3 shadow-lg border-2 border-naranja/20">
            <svg
              className="w-5 h-5 text-naranja"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
              />
            </svg>
            <span className="text-naranja font-bold text-sm uppercase tracking-wider">
              Arte Tradicional
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Artesanías Shipibo-Konibo
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Cada pieza es única, hecha a mano por nuestros maestros y la
            comunidad, preservando tradiciones ancestrales
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
          {categorias.map((categoria, index) => {
            const colors = getColorClasses(categoria.color);

            return (
              <motion.div
                key={categoria.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className={`group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 ${colors.border} ${colors.hoverBorder}`}
              >
                {/* Imagen */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={categoria.imagen}
                    alt={categoria.nombre}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tierra/90 via-black/50 to-transparent"></div>

                  <div className="absolute top-6 left-6">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 ${colors.badge} blur-md opacity-50`}
                      ></div>
                      <div
                        className={`relative ${colors.badge} px-5 py-2 rounded-full shadow-lg`}
                      >
                        <span className="text-white text-sm font-bold flex items-center gap-2">
                          <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                              clipRule="evenodd"
                            />
                          </svg>
                          Hecho a Mano
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">
                      {categoria.nombre}
                    </h3>
                    <div className="h-1 w-20 bg-gradient-to-r from-naranja via-dorado to-transparent rounded-full"></div>
                  </div>
                </div>

                <div className="p-6 md:p-8 relative">
                  <div className="absolute top-0 left-8 right-8 h-0.5 bg-gradient-to-r from-transparent via-naranja/30 to-transparent"></div>

                  <p className="text-foreground/80 leading-relaxed mb-6 text-base">
                    {categoria.descripcion}
                  </p>

                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent via-naranja/30 to-transparent"></div>
                    <svg
                      className={`w-5 h-5 ${colors.icon}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent via-naranja/30 to-transparent"></div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <p className="text-sm font-bold text-tierra flex items-center gap-2">
                      <span
                        className={`w-2 h-2 ${colors.badge} rounded-full`}
                      ></span>
                      Incluye:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {categoria.items.map((item, i) => (
                        <div
                          key={i}
                          className={`text-sm font-medium px-3 py-2 rounded-lg border transition-all duration-300 hover:scale-105 hover:shadow-md ${colors.tag}`}
                        >
                          <div className="flex items-center gap-2">
                            <svg
                              className="w-3 h-3 flex-shrink-0"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="leading-tight">{item}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => openGaleria(categoria)}
                    className={`w-full ${colors.button} text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group hover:shadow-xl`}
                  >
                    <svg
                      className="w-5 h-5 transition-transform group-hover:scale-110"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>Ver Galería</span>
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16 md:mt-20"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-naranja/5 via-dorado/5 to-dorado-claro/5 p-8 rounded-2xl shadow-xl border-2 border-naranja/20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-naranja to-dorado rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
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
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-tierra font-semibold text-lg md:text-xl mb-1">
                  ¿Interesado en Nuestras Artesanías?
                </p>
                <p className="text-foreground/60 text-sm md:text-base">
                  Cada compra apoya a los artesanos de la comunidad
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.artesanias)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-naranja whitespace-nowrap"
            >
              <span>Contactar</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Modal de Galería */}
      <GaleriaModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productos={selectedCategoria?.galeria || []}
        titulo={selectedCategoria?.nombre || ""}
        color={selectedCategoria?.color || "naranja"}
      />
    </section>
  );
};

export default ArtesaniasSection;
