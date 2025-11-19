"use client";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import instalacionesData from "@/data/instalaciones.json";
import { getWhatsAppLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface InstalacionCardProps {
  title: string;
  description: string;
  image: string;
  index: number;
}

const InstalacionCard = ({
  title,
  description,
  image,
  index,
}: InstalacionCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative h-[400px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <h3 className="text-white text-2xl md:text-3xl font-bold mb-2">
            {title}
          </h3>
          <p className="text-white/90 text-sm md:text-base leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {description}
          </p>
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-verdeVivo rounded-full animate-pulse"></div>
          <span className="text-white text-xs font-semibold">
            Espacio Natural
          </span>
        </div>
      </div>
    </motion.div>
  );
};

const InstalacionesSection = () => {
  const { instalaciones } = instalacionesData;

  return (
    <section
      className="w-full py-16 md:py-24 lg:py-30 relative overflow-hidden bg-white"
      style={{
        background: "linear-gradient(to bottom, #FEFEFE 0%, #FEFCEC 100%)",
      }}
    >
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Un Espacio Sagrado en la Selva
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Nuestras instalaciones están diseñadas para proporcionar comodidad
            mientras te conectas con la naturaleza y tu proceso de sanación
          </p>
        </motion.div>

        <div className="hidden lg:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {instalaciones.map((instalacion, index) => (
            <InstalacionCard
              key={instalacion.id}
              title={instalacion.title}
              description={instalacion.description}
              image={instalacion.image}
              index={index}
            />
          ))}
        </div>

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
              delay: 3000,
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
            className="instalaciones-swiper"
          >
            {instalaciones.map((instalacion, index) => (
              <SwiperSlide key={instalacion.id}>
                <InstalacionCard
                  title={instalacion.title}
                  description={instalacion.description}
                  image={instalacion.image}
                  index={index}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white p-6 md:p-8 rounded-2xl shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-principal rounded-xl flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-7 h-7 text-white"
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
              </div>
              <div className="text-left">
                <p className="text-tierra font-semibold text-lg mb-1">
                  ¿Listo para comenzar tu sanación?
                </p>
                <p className="text-foreground/60 text-sm">
                  Nuestros maestros están esperando por ti
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.reserva)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient-principal whitespace-nowrap"
            >
              <span>Reserva tu Lugar</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InstalacionesSection;
