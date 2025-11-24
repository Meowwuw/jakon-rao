"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import ShibiboPattern from "./ShibiboPattern";

const ContactoFormSection = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
    tratamiento: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-white relative overflow-hidden">
      <ShibiboPattern
        variant="kene2"
        useGradient={true}
        opacity={0.06}
        fadeEdges={true}
        fadeDirection="both"
      />

      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border-2 border-verdeVivo/10">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 mb-4 bg-gradient-principal rounded-full px-5 py-2 shadow-lg">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  <span className="text-white font-bold text-sm">
                    Formulario de Contacto
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-tierra mb-3">
                  Reserva o Consulta
                </h3>
                <p className="text-foreground/70">
                  Completa el formulario y nos pondremos en contacto contigo
                  pronto
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-tierra mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-verdeVivo transition-colors"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tierra mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-verdeVivo transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tierra mb-2">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-verdeVivo transition-colors"
                    placeholder="+51 948 337 458"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tierra mb-2">
                    Tratamiento de interés
                  </label>
                  <select
                    name="tratamiento"
                    value={formData.tratamiento}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-verdeVivo transition-colors"
                  >
                    <option value="">Selecciona un tratamiento</option>
                    <option value="kambo">Diabetes</option>
                    <option value="kambo">Cálculo de vesícula</option>
                    <option value="kambo">Cáncer</option>
                    <option value="kambo">VIH</option>
                    <option value="kambo">Cólicos</option>
                    <option value="kambo">TBC</option>
                    <option value="kambo">Próstata</option>
                    <option value="ayahuasca">Ceremonias de Ayahuasca</option>
                    <option value="banos">Baños de Florecimiento</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-tierra mb-2">
                    Mensaje *
                  </label>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-verdeVivo transition-colors resize-none"
                    placeholder="Cuéntanos sobre tu interés, expectativas o consultas..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-gradient-principal text-lg"
                >
                  <span>Enviar Mensaje</span>
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-verdeVivo/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-verdeVivo"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-tierra mb-2">
                    Ubicación
                  </h4>
                  <p className="text-foreground/80 leading-relaxed">
                    Yarinacocha – Pucallpa
                    <br />
                    Ucayali, Perú
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-primario-dark/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-primario-dark"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-tierra mb-2">
                    Teléfono
                  </h4>
                  <a
                    href="tel:+51 948 337 458"
                    className="text-foreground/80 hover:text-verdeVivo transition-colors block mb-1"
                  >
                    +51 948 337 458
                  </a>
                  <p className="text-sm text-verdeVivo font-semibold">
                    Disponible 24/7 por WhatsApp
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-dorado/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-8 h-8 text-dorado"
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
                </div>
                <div>
                  <h4 className="text-xl font-bold text-tierra mb-2">Email</h4>
                  <a
                    href="mailto:jakonrao@gmail.com"
                    className="text-foreground/80 hover:text-verdeVivo transition-colors block mb-1"
                  >
                    jakonrao@gmail.com
                  </a>
                  <p className="text-sm text-dorado font-semibold">
                    Respuesta en 24 horas
                  </p>
                </div>
              </div>
            </div>

            {/* Horarios */}
            <div className="bg-gradient-to-br from-verdeVivo/5 to-primario-dark/5 rounded-3xl p-6 md:p-8 shadow-lg border-2 border-verdeVivo/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-principal rounded-xl flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-tierra">
                  Horarios de Atención
                </h4>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Lunes - Viernes:</span>
                  <span className="font-semibold text-tierra">
                    8:00 AM - 6:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Sábados:</span>
                  <span className="font-semibold text-tierra">
                    9:00 AM - 4:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground/70">Domingos:</span>
                  <span className="font-semibold text-naranja">
                    Solo emergencias
                  </span>
                </div>
                <div className="pt-3 border-t border-verdeVivo/20">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/70">WhatsApp:</span>
                    <span className="font-bold text-verdeVivo">
                      24/7 disponible
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3948.4310027902093!2d-74.65635992498997!3d-8.259824991773952!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zOMKwMTUnMzUuNCJTIDc0wrAzOScxMy42Ilc!5e0!3m2!1ses!2spe!4v1764013640154!5m2!1ses!2spe"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactoFormSection;
