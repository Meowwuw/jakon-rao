"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import plantasData from "@/data/plantas.json";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PlantasSection = () => {
  const { plantas } = plantasData;

  const colorVariants = [
    "bg-verdeVivo/10 text-verdeVivo border-verdeVivo/20",
    "bg-dorado/10 text-dorado border-dorado/20",
    "bg-primario-light/10 text-primario-light border-primario-light/20",
    "bg-primario-dark/10 text-primario-dark border-primario-dark/20",
    "bg-naranja/10 text-naranja border-naranja/20"
  ];

  return (
    <section className="w-full pb-5 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-10 w-96 h-96 bg-dorado opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-verdeVivo opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primario-dark opacity-5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-6 bg-gradient-to-r from-verdeVivo/10 via-dorado/10 to-primario-dark/10 rounded-full px-6 py-3 shadow-lg border-2 border-verdeVivo/20">
            <svg className="w-5 h-5 text-verdeVivo" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-verdeVivo font-bold text-sm uppercase tracking-wider">
              Plantas Maestras
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Nuestras Plantas Sagradas
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Trabajamos con plantas maestras de la Amazonía, cada una con 
            propiedades curativas únicas
          </p>
        </motion.div>

        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plantas.map((planta, index) => (
            <motion.div
              key={planta.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-dorado/30"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={planta.imagen}
                  alt={planta.nombre}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bg-gradient-to-t from-tierra/80 to-transparent"></div>
                
                {planta.esMaestra && (
                  <div className="absolute top-4 right-4">
                    <div className="relative">
                      <div className="absolute inset-0 bg-dorado blur-md opacity-50"></div>
                      <div className="relative bg-dorado px-4 py-2 rounded-full shadow-lg">
                        <span className="text-white text-xs font-bold flex items-center gap-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          Planta Maestra
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-verdeVivo via-dorado to-primario-dark"></div>
              </div>

              <div className="p-6 relative">
                <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-dorado/30 to-transparent"></div>

                <h3 className="text-2xl font-bold text-tierra mb-2 group-hover:text-verdeVivo transition-colors">
                  {planta.nombre}
                </h3>
                {planta.nombreCientifico && (
                  <p className="text-sm italic text-primario-dark mb-3 font-medium">
                    {planta.nombreCientifico}
                  </p>
                )}
                <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                  {planta.descripcion}
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dorado/30 to-transparent"></div>
                  <svg className="w-4 h-4 text-dorado" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <div className="flex-1 h-px bg-gradient-to-l from-transparent via-dorado/30 to-transparent"></div>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-bold text-tierra flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-dorado rounded-full"></span>
                    Propiedades Curativas:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {planta.propiedades.map((prop, i) => (
                      <span
                        key={i}
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-300 hover:scale-105 hover:shadow-md ${
                          colorVariants[i % colorVariants.length]
                        }`}
                      >
                        {prop}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swiper */}
        <div className="lg:hidden">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.1}
            centeredSlides={true}
            loop={true}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2.2,
                spaceBetween: 24,
                centeredSlides: false,
              },
            }}
            className="plantas-swiper"
          >
            {plantas.map((planta) => (
              <SwiperSlide key={planta.id}>
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg h-full border-2 border-dorado/20">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={planta.imagen}
                      alt={planta.nombre}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-tierra/80 via-black/40 to-transparent"></div>
                    {planta.esMaestra && (
                      <div className="absolute top-4 right-4">
                        <div className="relative">
                          <div className="absolute inset-0 bg-dorado blur-md opacity-50"></div>
                          <div className="relative bg-dorado px-4 py-2 rounded-full shadow-lg">
                            <span className="text-white text-xs font-bold flex items-center gap-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              Planta Maestra
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-verdeVivo via-dorado to-primario-dark"></div>
                  </div>

                  <div className="p-6 relative">
                    <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-transparent via-dorado/30 to-transparent"></div>

                    <h3 className="text-2xl font-bold text-tierra mb-2">
                      {planta.nombre}
                    </h3>
                    {planta.nombreCientifico && (
                      <p className="text-sm italic text-primario-dark mb-3 font-medium">
                        {planta.nombreCientifico}
                      </p>
                    )}
                    <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                      {planta.descripcion}
                    </p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-dorado/30 to-transparent"></div>
                      <svg className="w-4 h-4 text-dorado" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-dorado/30 to-transparent"></div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-sm font-bold text-tierra flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-dorado rounded-full"></span>
                        Propiedades Curativas:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {planta.propiedades.map((prop, i) => (
                          <span
                            key={i}
                            className={`text-xs font-medium px-3 py-1.5 rounded-full border ${
                              colorVariants[i % colorVariants.length]
                            }`}
                          >
                            {prop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default PlantasSection;