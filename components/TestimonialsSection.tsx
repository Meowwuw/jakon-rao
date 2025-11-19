"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import testimoniosData from "@/data/testimonios.json";
import ShibiboPattern from "./ShibiboPattern";
import TestimonialCard from "./TestimonialCard";

import "swiper/css";
import "swiper/css/pagination";

const TestimonialsSection = () => {
  const { testimonios } = testimoniosData;

  return (
    <section className="pt-20 md:pt-28 bg-gradient-to-b from-white via-background/30 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-principal opacity-5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-dorado opacity-5 rounded-full blur-3xl"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-tierra mb-6 leading-tight">
            Historias de Transformación
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed max-w-2xl mx-auto">
            Escucha las experiencias de quienes han encontrado sanación y
            renovación en nuestro centro de medicina ancestral.
          </p>
        </div>

        <div className="max-w-7xl mx-auto relative p-4 md:p-8 bg-white/50 rounded-2xl overflow-hidden py-20 md:py-20">
          <ShibiboPattern variant="kene2" useGradient={true} opacity={0.18} />

          <div className="hidden lg:grid grid-cols-3 gap-8">
            {testimonios.map((testimonio) => (
              <TestimonialCard
                key={testimonio.id}
                nombre={testimonio.nombre}
                tratamiento={testimonio.tratamiento}
                calificacion={testimonio.calificacion}
                testimonio={testimonio.testimonio}
                imagen={testimonio.imagen}
                fecha={testimonio.fecha}
                pais={testimonio.pais}
                colorBorde={testimonio.colorBorde as "verde" | "cyan" | "gray"}
              />
            ))}
          </div>

          <div className="lg:hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={16}
              slidesPerView={1.15}
              centeredSlides={true}
              loop={true}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                480: {
                  slidesPerView: 1.2,
                  spaceBetween: 16,
                },
                640: {
                  slidesPerView: 1.3,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 2.2,
                  spaceBetween: 24,
                  centeredSlides: false,
                },
              }}
              className="testimonials-swiper-mobile"
            >
              {testimonios.map((testimonio) => (
                <SwiperSlide key={testimonio.id}>
                  <TestimonialCard
                    nombre={testimonio.nombre}
                    tratamiento={testimonio.tratamiento}
                    calificacion={testimonio.calificacion}
                    testimonio={testimonio.testimonio}
                    imagen={testimonio.imagen}
                    fecha={testimonio.fecha}
                    pais={testimonio.pais}
                    colorBorde={
                      testimonio.colorBorde as "verde" | "cyan" | "gray"
                    }
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
