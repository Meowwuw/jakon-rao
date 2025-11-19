import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  breadcrumbs: BreadcrumbItem[];
}

const PageHeader = ({
  title,
  subtitle,
  backgroundImage,
  breadcrumbs,
}: PageHeaderProps) => {
  return (
    <header
      className="relative w-full h-[50vh] md:h-[60vh] bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      <div className="absolute inset-0 bg-black/50" />


      <div className="relative z-10 flex flex-col items-center text-center text-white px-4 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm md:text-base">
            {breadcrumbs.map((item, index) => (
              <li key={item.href} className="flex items-center gap-2">
                <Link
                  href={item.href}
                  className="hover:text-dorado transition-colors duration-300"
                >
                  {item.label}
                </Link>
                {index < breadcrumbs.length - 1 && (
                  <svg
                    className="w-4 h-4 text-white/60"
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
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            {title}
          </h1>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-white to-white"></div>
            <div className="w-2 h-2 bg-dorado rounded-full"></div>
            <div className="h-0.5 w-16 bg-gradient-to-r from-white via-white to-transparent"></div>
          </div>

          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="absolute bottom-10 z-10 animate-bounce">
        <svg
          className="w-8 h-8 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </header>
  );
};

export default PageHeader;