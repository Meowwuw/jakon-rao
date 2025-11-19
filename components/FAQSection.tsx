"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import faqsData from "@/data/faqs.json";

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

const FAQItem = ({ question, answer, index }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-left p-6 md:p-8 rounded-2xl transition-all duration-300 ${
          isOpen
            ? "bg-gradient-principal text-white shadow-2xl"
            : "bg-white hover:bg-gradient-to-br hover:from-verdeVivo/5 hover:to-primario-dark/5 shadow-lg hover:shadow-xl"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <div
            className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-white/20"
                : "bg-gradient-principal group-hover:scale-110"
            }`}
          >
            <svg
              className={`w-5 h-5 md:w-6 md:h-6 transition-colors duration-300 ${
                isOpen ? "text-white" : "text-white"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>

          <h3
            className={`flex-1 font-semibold text-base md:text-lg transition-colors duration-300 ${
              isOpen ? "text-white" : "text-tierra"
            }`}
          >
            {question}
          </h3>

          <div
            className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-white/20 rotate-180"
                : "bg-verdeVivo/10 group-hover:bg-verdeVivo/20"
            }`}
          >
            <svg
              className={`w-5 h-5 transition-colors duration-300 ${
                isOpen ? "text-white" : "text-verdeVivo"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6 pl-14 md:pl-16 pr-4">
                <p className="text-white/90 leading-relaxed text-sm md:text-base">
                  {answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
};

const FAQSection = () => {
  const { faqs } = faqsData;

  return (
    <section 
      className="w-full py-16 md:py-24 lg:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #FEFEFE 0%, #FEFCEC 100%)'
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
            Resolvemos tus Dudas
          </h2>

          <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
            Encuentra respuestas a las preguntas más comunes sobre nuestros
            tratamientos y ceremonias de medicina ancestral.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4 md:space-y-5">
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;