"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import CustomCloseIcon from "./CustomCloseIcon";
import { getWhatsAppLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

const MenuIcon = ({ isScrolled }: { isScrolled: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-8 w-8 transition-colors duration-300 ${
      isScrolled ? "text-gradient-principal" : "text-white"
    }`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6h16M4 12h16m-7 6h7"
    />
  </svg>
);

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full p-4 z-20 transition-all duration-300 ${
          isScrolled
            ? "bg-background shadow-lg border-b-4 border-gradient-bottom"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center space-x-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src={isScrolled ? "/images/logo-dark.svg" : "/images/logo.svg"}
              alt="Jakon Rao Logo"
              width={50}
              height={40}
            />
            <span
              className={`font-semibold text-2xl transition-colors duration-300 ${
                isScrolled ? "text-primario" : "text-white"
              }`}
            >
              JAKON RAO
            </span>
          </Link>

          <div
            className={`hidden md:flex items-center space-x-8 text-[19px] font-medium transition-colors duration-300 ${
              isScrolled ? "text-foreground" : "text-white"
            }`}
          >
            <Link
              href="/nosotros"
              className={`transition-colors ${
                isScrolled ? "hover:text-primario" : "hover:text-gray-300"
              }`}
            >
              Nosotros
            </Link>
            <Link
              href="/tratamientos"
              className={`transition-colors ${
                isScrolled ? "hover:text-primario" : "hover:text-gray-300"
              }`}
            >
              Tratamientos
            </Link>
            <Link
              href="/artesanias"
              className={`transition-colors ${
                isScrolled ? "hover:text-primario" : "hover:text-gray-300"
              }`}
            >
              Artesanías
            </Link>
            <Link
              href="/contacto"
              className={`transition-colors ${
                isScrolled ? "hover:text-primario" : "hover:text-gray-300"
              }`}
            >
              Contáctenos
            </Link>
          </div>

          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGES.reserva)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block btn-gradient-principal"
          >
            <span>Reserva Ahora</span>
          </a>

          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <MenuIcon isScrolled={isScrolled} />
            </button>
          </div>
        </div>
      </nav>

      {/* Menú Mobile */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-xs bg-white text-black p-6
                   transform transition-transform duration-300 ease-in-out z-50
                   ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center mb-12">
          <Link
            href="/"
            className="flex items-center space-x-3"
            onClick={() => setIsMenuOpen(false)}
          >
            <Image
              src="/images/logo-dark.svg"
              alt="Jakon Rao Logo"
              width={50}
              height={40}
            />
            <span className="font-semibold text-xl text-gray-800">
              JAKON RAO
            </span>
          </Link>

          <button
            onClick={() => setIsMenuOpen(false)}
            className="btn-close-icon"
          >
            <CustomCloseIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-col space-y-6 text-xl items-start">
          <Link
            href="/nosotros"
            className="hover:text-primario transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Nosotros
          </Link>
          <Link
            href="/tratamientos"
            className="hover:text-primario transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Tratamientos
          </Link>
          <Link
            href="/artesanias"
            className="hover:text-primario transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Artesanías
          </Link>
          <Link
            href="/contacto"
            className="hover:text-primario transition-colors"
            onClick={() => setIsMenuOpen(false)}
          >
            Contáctenos
          </Link>
        </div>

        <a
          href={getWhatsAppLink(WHATSAPP_MESSAGES.reserva)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-11/12 text-center btn-gradient-principal"
          onClick={() => setIsMenuOpen(false)}
        >
          <span>Reserva Ahora</span>
        </a>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;
