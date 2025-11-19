"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface MaestroCardProps {
  nombre: string;
  nombreTradicional: string;
  tipo: string;
  especialidad: string;
  descripcion: string;
  imagen: string;
  index: number;
}

const MaestroCard = ({
  nombre,
  nombreTradicional,
  tipo,
  especialidad,
  descripcion,
  imagen,
  index,
}: MaestroCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group relative"
    >
      <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
        <div className="relative h-80 w-full overflow-hidden">
          <Image
            src={imagen}
            alt={nombre}
            fill
            className="object-cover object-center group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="absolute top-4 right-4">
            <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
              <span className="text-verdeVivo font-bold text-sm">{tipo}</span>
            </div>
          </div>

          <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <div className="bg-gradient-principal/90 backdrop-blur-sm px-4 py-2 rounded-xl">
              <p className="text-white text-sm font-medium">
                Nombre tradicional
              </p>
              <p className="text-white text-xl font-bold">{nombreTradicional}</p>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 flex-grow flex flex-col">
          <h3 className="text-2xl font-bold text-tierra mb-2 leading-tight">
            {nombre}
          </h3>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-gradient-principal rounded-full"></div>
            <p className="text-verdeVivo font-semibold text-sm uppercase tracking-wider">
              {especialidad}
            </p>
          </div>

          <p className="text-foreground/70 leading-relaxed text-sm mb-6 flex-grow">
            {descripcion}
          </p>

          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            <div className="flex-grow h-0.5 bg-gradient-to-r from-verdeVivo/20 to-transparent"></div>
            <svg
              className="w-5 h-5 text-verdeVivo"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <div className="flex-grow h-0.5 bg-gradient-to-l from-verdeVivo/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MaestroCard;