interface ShibiboPatternProps {
  color?: string;
  opacity?: number;
  variant?: 'kene1' | 'kene2' | 'kene3';
  useGradient?: boolean;
  gradientType?: 'verde' | 'naranja';
  fadeEdges?: boolean; 
  fadeDirection?: 'top' | 'bottom' | 'both' | 'all'; 
}

const ShibiboPattern = ({ 
  color = "#487D32", 
  opacity = 0.08,
  variant = 'kene1',
  useGradient = false,
  gradientType = 'verde', 
  fadeEdges = false,
  fadeDirection = 'bottom'
}: ShibiboPatternProps) => {
  
  // Patrón con gradiente verde 
  const gradientPatternVerde = `data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad-verde' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23487D32;stop-opacity:${opacity}' /%3E%3Cstop offset='50%25' style='stop-color:%2336835B;stop-opacity:${opacity}' /%3E%3Cstop offset='100%25' style='stop-color:%231D8D93;stop-opacity:${opacity}' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20zm20 20h20v20H40V40zm20 20h20v20H60V60zm20 20h20v20H80V80zM20 0h20v20H20V0zm20 20h20v20H40V20zm20 20h20v20H60V40zm20 20h20v20H80V60zm20 20h20v20h-20V80zM0 20h20v20H0V20zm40 0h20v20H40V20zm40 0h20v20H80V20zM0 40h20v20H0V40zm40 0h20v20H40V40zm40 0h20v20H80V40zM0 60h20v20H0V60zm40 0h20v20H40V60zm40 0h20v20H80V60zM0 80h20v20H0V80zm40 0h20v20H40V80zm40 0h20v20H80V80zM20 100h20v20H20v-20zm40 0h20v20H60v-20zm-20-20h20v20H40V80z' fill='url(%23grad-verde)'/%3E%3C/svg%3E`;
  
  // Patrón con gradiente naranja 
  const gradientPatternNaranja = `data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3ClinearGradient id='grad-naranja' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23FE9A00;stop-opacity:${opacity}' /%3E%3Cstop offset='50%25' style='stop-color:%23F5C176;stop-opacity:${opacity}' /%3E%3Cstop offset='100%25' style='stop-color:%23FACC15;stop-opacity:${opacity}' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20zm20 20h20v20H40V40zm20 20h20v20H60V60zm20 20h20v20H80V80zM20 0h20v20H20V0zm20 20h20v20H40V20zm20 20h20v20H60V40zm20 20h20v20H80V60zm20 20h20v20h-20V80zM0 20h20v20H0V20zm40 0h20v20H40V20zm40 0h20v20H80V20zM0 40h20v20H0V40zm40 0h20v20H40V40zm40 0h20v20H80V40zM0 60h20v20H0V60zm40 0h20v20H40V60zm40 0h20v20H80V60zM0 80h20v20H0V80zm40 0h20v20H40V80zm40 0h20v20H80V80zM20 100h20v20H20v-20zm40 0h20v20H60v-20zm-20-20h20v20H40V80z' fill='url(%23grad-naranja)'/%3E%3C/svg%3E`;
  
  const encodedColor = encodeURIComponent(color).replace('#', '%23');
  
  const solidPatterns = {
    kene1: `data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10h80v2H10V10zm0 8h80v2H10v-2zm8 8h64v2H18v-2zm0 8h64v2H18v-2zm-8 8h80v2H10v-2zm0 8h80v2H10v-2zm8 8h64v2H18v-2zm0 8h64v2H18v-2zm-8 8h80v2H10v-2zm0 8h80v2H10v-2zM18 82h64v2H18v-2zm0 8h64v2H18v-2z M30 10v80h2V10h-2zm8 0v80h2V10h-2zm8 8v64h2V18h-2zm8 0v64h2V18h-2zm8-8v80h2V10h-2zm8 0v80h2V10h-2zm8 8v64h2V18h-2zm8 0v64h2V18h-2z' fill='${encodedColor}' fill-opacity='${opacity}'/%3E%3C/svg%3E`,
    
    kene2: `data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h20v20H0V0zm20 20h20v20H20V20zm20 20h20v20H40V40zm20 20h20v20H60V60zm20 20h20v20H80V80zM20 0h20v20H20V0zm20 20h20v20H40V20zm20 20h20v20H60V40zm20 20h20v20H80V60zm20 20h20v20h-20V80zM0 20h20v20H0V20zm40 0h20v20H40V20zm40 0h20v20H80V20zM0 40h20v20H0V40zm40 0h20v20H40V40zm40 0h20v20H80V40zM0 60h20v20H0V60zm40 0h20v20H40V60zm40 0h20v20H80V60zM0 80h20v20H0V80zm40 0h20v20H40V80zm40 0h20v20H80V80zM20 100h20v20H20v-20zm40 0h20v20H60v-20zm-20-20h20v20H40V80z' fill='${encodedColor}' fill-opacity='${opacity}'/%3E%3C/svg%3E`,
    
    kene3: `data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${encodedColor}' stroke-width='2' stroke-opacity='${opacity}'%3E%3Cpath d='M0 10h80M0 30h80M0 50h80M0 70h80M10 0v80M30 0v80M50 0v80M70 0v80'/%3E%3Cpath d='M10 10h20v20H10V10zm0 40h20v20H10V50zm40-40h20v20H50V10zm0 40h20v20H50V50z'/%3E%3Cpath d='M20 20h10v10H20V20zm0 30h10v10H20V50zm30-30h10v10H50V20zm0 30h10v10H50V50z'/%3E%3C/g%3E%3C/svg%3E`
  };

  let pattern;
  if (useGradient && variant === 'kene2') {
    pattern = gradientType === 'naranja' ? gradientPatternNaranja : gradientPatternVerde;
  } else {
    pattern = solidPatterns[variant];
  }
    
  const size = variant === 'kene1' ? '100px' : variant === 'kene2' ? '120px' : '80px';

  const maskImages = {
    top: 'linear-gradient(to bottom, transparent 0%, black 15%, black 100%)',
    bottom: 'linear-gradient(to bottom, black 0%, black 85%, transparent 100%)',
    both: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
    all: 'radial-gradient(ellipse at center, black 40%, transparent 100%)'
  };

  const baseStyle: React.CSSProperties = {
    backgroundImage: `url("${pattern}")`,
    backgroundSize: size,
    backgroundRepeat: 'repeat'
  };

  const fadeStyle: React.CSSProperties = fadeEdges ? {
    ...baseStyle,
    WebkitMaskImage: maskImages[fadeDirection],
    maskImage: maskImages[fadeDirection]
  } : baseStyle;

  return (
    <div 
      className="absolute inset-0 pointer-events-none"
      style={fadeStyle}
    />
  );
};

export default ShibiboPattern;