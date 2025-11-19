import React from 'react';
import Image from 'next/image';

const themeColors = {
  verde: {
    border: 'border-verdeVivo',
    bg: 'bg-verdeVivo',
    text: 'text-verdeVivo',
    hoverBg: 'hover:bg-verdeVivo'
  },
  cyan: {
    border: 'border-primario-dark',
    bg: 'bg-primario-dark',
    text: 'text-primario-dark',
    hoverBg: 'hover:bg-primario-dark'
  },
  naranja: {
    border: 'border-naranja',
    bg: 'bg-naranja',
    text: 'text-naranja',
    hoverBg: 'hover:bg-naranja'
  },
};

type CardProps = {
  iconSrc: string;
  title: string;
  description: string;
  features: string[];
  duration: string;
  theme: keyof typeof themeColors;
};

const TreatmentCard: React.FC<CardProps> = ({
  iconSrc,
  title,
  description,
  features,
  duration,
  theme
}) => {
  const colors = themeColors[theme];

  return (
    <div className={`flex flex-col bg-white border-t-4 ${colors.border} rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 h-full`}>
      {/* Ícono */}
      <div className={`p-3 ${colors.bg} rounded-full w-fit mb-4`}>
        <Image
          src={iconSrc}
          alt={`${title} icon`}
          width={28}
          height={28}
          className="filter brightness-0 invert"
        />
      </div>

      {/* Título y descripción */}
      <h3 className="text-xl font-bold text-tierra mb-2">{title}</h3>
      <p className="text-foreground/60 text-sm mb-4 leading-relaxed">{description}</p>

      {/* Features */}
      <ul className="space-y-2.5 mb-6 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2.5">
            <div className="flex-shrink-0 w-4 h-4 mt-0.5">
              <svg className={`w-4 h-4 ${colors.text}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-foreground/70 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Footer con duración y botón */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
        <span className="text-xs text-foreground/50 font-medium">{duration}</span>
        <a
          href="#"
          className={`font-semibold text-sm border-2 ${colors.border} ${colors.text} px-5 py-2 rounded-lg transition-all duration-300 ${colors.hoverBg} hover:text-white`}
        >
          Más información
        </a>
      </div>
    </div>
  );
};

export default TreatmentCard;