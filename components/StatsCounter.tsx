"use client";
import { useEffect, useRef, useState } from "react";

interface StatItemProps {
  value: string;
  label: string;
  color: string;
  suffix?: string;
}

const StatItem = ({ value, label, color, suffix = "" }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const numericValue = parseInt(value.replace(/\D/g, "")) || 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const duration = 2000; 

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      setCount(Math.floor(progress * numericValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, numericValue]);

  return (
    <div ref={ref} className="text-center">
      <div className={`text-4xl md:text-5xl font-bold ${color} mb-2`}>
        {count}
        {suffix}
      </div>
      <div className="text-sm text-foreground/60">{label}</div>
    </div>
  );
};

const StatsCounter = () => {
  const stats = [
    {
      value: "500+",
      label: "Personas Sanadas",
      color: "text-primario",
      suffix: "+",
    },
    {
      value: "40+",
      label: "Años de Experiencia",
      color: "text-verdeVivo",
      suffix: "+",
    },
    {
      value: "98%",
      label: "Satisfacción",
      color: "text-primario-dark",
      suffix: "%",
    },
    {
      value: "5★",
      label: "Calificación",
      color: "text-dorado",
      suffix: "★",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
      {stats.map((stat, index) => (
        <StatItem
          key={index}
          value={stat.value}
          label={stat.label}
          color={stat.color}
          suffix={stat.suffix}
        />
      ))}
    </div>
  );
};

export default StatsCounter;