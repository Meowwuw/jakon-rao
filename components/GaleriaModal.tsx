"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface ProductoGaleria {
  imagen: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  disponible: boolean;
}

interface GaleriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  productos: ProductoGaleria[];
  titulo: string;
  color: string;
  initialIndex?: number;
}

const GaleriaModal = ({
  isOpen,
  onClose,
  productos,
  titulo,
  color,
  initialIndex = 0,
}: GaleriaModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (productos.length > 0 && currentIndex >= productos.length) {
      setCurrentIndex(0);
    }
  }, [productos, currentIndex]);

  if (!productos || productos.length === 0) {
    return null;
  }

  const getColorClasses = (color: string) => {
    switch (color) {
      case "naranja":
        return {
          gradient: "from-naranja to-dorado",
          bg: "bg-naranja",
          text: "text-naranja",
          border: "border-naranja",
          ring: "ring-naranja/30",
        };
      case "dorado":
        return {
          gradient: "from-dorado to-dorado-claro",
          bg: "bg-dorado",
          text: "text-dorado",
          border: "border-dorado",
          ring: "ring-dorado/30",
        };
      case "doradoClaro":
        return {
          gradient: "from-dorado-claro to-naranja",
          bg: "bg-dorado-claro",
          text: "text-dorado-claro",
          border: "border-dorado-claro",
          ring: "ring-dorado-claro/30",
        };
      default:
        return {
          gradient: "from-naranja to-dorado",
          bg: "bg-naranja",
          text: "text-naranja",
          border: "border-naranja",
          ring: "ring-naranja/30",
        };
    }
  };

  const colors = getColorClasses(color);

  const safeIndex = Math.min(currentIndex, productos.length - 1);
  const currentProduct = productos[safeIndex];

  if (!currentProduct) {
    return null;
  }

  const getDescriptionPreview = (
    description: string,
    wordLimit: number = 40
  ) => {
    if (!description) {
      return {
        preview: "",
        hasMore: false,
        wordCount: 0,
      };
    }

    const words = description.split(" ");
    const hasMoreWords = words.length > wordLimit;
    const preview = words.slice(0, wordLimit).join(" ");

    return {
      preview: hasMoreWords ? preview + "..." : description,
      hasMore: hasMoreWords,
      wordCount: words.length,
    };
  };

  const descriptionData = getDescriptionPreview(currentProduct.descripcion, 40);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % productos.length);
    setIsExpanded(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + productos.length) % productos.length);
    setIsExpanded(false);
  };

  const handleSolicitarInfo = () => {
    const mensaje = encodeURIComponent(
      `¡Hola Jakon Rao!\n\n` +
        `Estoy interesado/a en:\n\n` +
        `Producto: ${currentProduct.titulo}\n` +
        `Categoría: ${currentProduct.categoria}\n\n` +
        `Me gustaría recibir más información sobre precio, disponibilidad y envío.\n\n` +
        `Gracias`
    );
    window.open(`https://wa.me/51951177917?text=${mensaje}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/95 z-50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full max-w-7xl max-h-[95vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col">
              <div
                className={`bg-gradient-to-r ${colors.gradient} p-4 md:p-6 flex items-center justify-between flex-shrink-0`}
              >
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {titulo}
                  </h3>
                  <p className="text-white/90 text-xs md:text-sm">
                    {safeIndex + 1} de {productos.length} productos
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all duration-300 group"
                >
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6 text-white transition-transform group-hover:rotate-90 duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-hidden flex flex-col">
                <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8 p-6 lg:p-8 h-full">
                  <div className="relative h-full max-h-[calc(95vh-280px)] bg-gray-100 rounded-2xl overflow-hidden group flex items-center justify-center">
                    <img
                      src={currentProduct.imagen}
                      alt={currentProduct.titulo}
                      className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />

                    {productos.length > 1 && (
                      <>
                        <button
                          onClick={prevSlide}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                        >
                          <svg
                            className={`w-6 h-6 ${colors.text}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 19l-7-7 7-7"
                            />
                          </svg>
                        </button>
                        <button
                          onClick={nextSlide}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110"
                        >
                          <svg
                            className={`w-6 h-6 ${colors.text}`}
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
                      </>
                    )}
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="text-2xl lg:text-3xl font-bold text-tierra mb-3 lg:mb-4">
                        {currentProduct.titulo}
                      </h4>

                      <p className="text-foreground/80 leading-relaxed mb-4 lg:mb-6 text-base lg:text-lg">
                        {currentProduct.descripcion}
                      </p>

                      <div className="space-y-3 lg:space-y-4 mb-6 lg:mb-8">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-tierra/60 w-28">
                            Categoría:
                          </span>
                          <span className={`${colors.text} font-semibold`}>
                            {currentProduct.categoria}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-tierra/60 w-28">
                            Disponible:
                          </span>
                          <span
                            className={`font-semibold ${
                              currentProduct.disponible
                                ? "text-verdeVivo"
                                : "text-red-500"
                            }`}
                          >
                            {currentProduct.disponible ? "Sí" : "Agotado"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleSolicitarInfo}
                      className={`w-full bg-gradient-to-r ${colors.gradient} text-white font-bold py-3 lg:py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3`}
                    >
                      <svg
                        className="w-5 lg:w-6 h-5 lg:h-6"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      <span>Solicitar Información</span>
                    </button>
                  </div>
                </div>

                {/* Mobile */}
                <div
                  className="md:hidden flex-1 overflow-y-scroll"
                  style={{ maxHeight: "calc(95vh - 200px)" }}
                >
                  <div className="p-4 space-y-4">
                    <div className="h-64 bg-gray-100 rounded-2xl overflow-hidden relative flex items-center justify-center">
                      <img
                        src={currentProduct.imagen}
                        alt={currentProduct.titulo}
                        className="max-w-full max-h-full object-contain"
                      />

                      {productos.length > 1 && (
                        <>
                          <button
                            onClick={prevSlide}
                            className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg"
                          >
                            <svg
                              className={`w-5 h-5 ${colors.text}`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={nextSlide}
                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg"
                          >
                            <svg
                              className={`w-5 h-5 ${colors.text}`}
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
                        </>
                      )}
                    </div>

                    <h4 className="text-xl font-bold text-tierra">
                      {currentProduct.titulo}
                    </h4>

                    <div>
                      <p className="text-foreground/80 text-sm leading-relaxed">
                        {isExpanded
                          ? currentProduct.descripcion
                          : descriptionData.preview}
                      </p>

                      {descriptionData.hasMore && (
                        <button
                          onClick={() => setIsExpanded(!isExpanded)}
                          className={`mt-2 text-sm font-semibold ${colors.text} flex items-center gap-1 hover:underline transition-all`}
                        >
                          <span>{isExpanded ? "Ver menos" : "Ver más"}</span>
                          <svg
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex gap-3">
                        <span className="text-sm text-tierra/60">
                          Categoría:
                        </span>
                        <span
                          className={`text-sm font-semibold ${colors.text}`}
                        >
                          {currentProduct.categoria}
                        </span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-sm text-tierra/60">
                          Disponible:
                        </span>
                        <span
                          className={`text-sm font-semibold ${
                            currentProduct.disponible
                              ? "text-verdeVivo"
                              : "text-red-500"
                          }`}
                        >
                          {currentProduct.disponible ? "Sí" : "Agotado"}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleSolicitarInfo}
                      className={`w-full bg-gradient-to-r ${colors.gradient} text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      <span>Solicitar Información</span>
                    </button>
                  </div>
                </div>
              </div>

              {productos.length > 1 && (
                <div className="border-t border-gray-200 p-3 md:p-4 bg-gray-50 flex-shrink-0">
                  <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {productos.map((producto, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentIndex(index);
                          setIsExpanded(false);
                        }}
                        className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-xl overflow-hidden border-3 transition-all duration-300 ${
                          safeIndex === index
                            ? `${colors.border} ring-4 ${colors.ring} scale-105 shadow-lg`
                            : "border-gray-300 hover:border-gray-400 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={producto.imagen}
                          alt={producto.titulo}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default GaleriaModal;
