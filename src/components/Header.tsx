import React, { useState } from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
      setMenuOpen(false);
    }
  };

  return (
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full bg-black/90 backdrop-blur-md z-50 text-white"
      >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1
          className="text-2xl font-bold cursor-pointer text-blue-400"
          onClick={() => scrollToSection("hero")}
        >
          Julián Mandaio
        </h1>

        {/* Menú escritorio */}
        <nav className="hidden md:flex gap-8 items-center">
          <button
            onClick={() => scrollToSection("skills")}
            className="hover:text-blue-400 transition"
          >
            Habilidades
          </button>
          <button
            onClick={() => scrollToSection("projects")}
            className="hover:text-blue-400 transition"
          >
            Proyectos
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="hover:text-blue-400 transition"
          >
            Sobre mí
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="hover:text-blue-400 transition"
          >
            Contacto
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition"
          >
            Trabajemos juntos
          </button>
        </nav>

        {/* Botón menú móvil */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="flex flex-col p-4 gap-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left"
            >
              Sobre mí
            </button>

            <button
              onClick={() => scrollToSection("projects")}
              className="text-left"
            >
              Proyectos
            </button>

            <button
              onClick={() => scrollToSection("skills")}
              className="text-left"
            >
              Habilidades
            </button>

            <button
              onClick={() => scrollToSection("contact")}
              className="text-left"
            >
              Contacto
            </button>
          </div>
        </div>
      )}
    </motion.header>
  ); 
};

export default Header;