// components/MaestrosSection.tsx
"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import maestrosData from "@/data/maestros.json";
import MaestroCard from "./MaestroCard";
import ShibiboPattern from "./ShibiboPattern";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const MaestrosSection = () => {
  const { maestros } = maestrosData;
  const hasMultipleSlides = maestros.length > 1;

  return (
    <section
      className="w-full pt-16 md:pt-24 lg:pt-32 relative overflow-hidden"
      style={{ backgroundColor: "#FEFEFE" }}
    >
      <ShibiboPattern
        variant="kene2"
        useGradient={true}
        opacity={0.06}
        fadeEdges={true}
        fadeDirection="both"
      />

      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-principal opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-dorado opacity-5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Maestros Curanderos
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Conoce a los guardianes de la sabiduría ancestral que guiarán tu
            proceso de sanación con amor y dedicación
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={32}
            slidesPerView={1.1}
            centeredSlides={true}
            loop={hasMultipleSlides}
            navigation={{
              nextEl: ".maestros-next",
              prevEl: ".maestros-prev",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            autoplay={
              hasMultipleSlides
                ? {
                    delay: 3000,
                    disableOnInteraction: false,
                  }
                : false
            }
            breakpoints={{
              480: {
                slidesPerView: 1.15,
                spaceBetween: 24,
              },
              640: {
                slidesPerView: 1.3,
                spaceBetween: 24,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 32,
                centeredSlides: false,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 32,
                centeredSlides: false,
              },
            }}
            className="maestros-swiper"
          >
            {maestros.map((maestro, index) => (
              <SwiperSlide key={maestro.id} className="h-auto">
                <MaestroCard
                  nombre={maestro.nombre}
                  nombreTradicional={maestro.nombreTradicional}
                  tipo={maestro.tipo}
                  especialidad={maestro.especialidad}
                  descripcion={maestro.descripcion}
                  imagen={maestro.imagen}
                  index={index}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="maestros-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 hidden lg:flex w-12 h-12 bg-white rounded-full items-center justify-center shadow-xl hover:bg-gradient-principal hover:text-white transition-all duration-300 group">
            <svg
              className="w-6 h-6 text-verdeVivo group-hover:text-white transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button className="maestros-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 hidden lg:flex w-12 h-12 bg-white rounded-full items-center justify-center shadow-xl hover:bg-gradient-principal hover:text-white transition-all duration-300 group">
            <svg
              className="w-6 h-6 text-verdeVivo group-hover:text-white transition-colors"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MaestrosSection;
