import React from "react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-950 border-t border-gray-800 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Contenido principal */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">

          {/* Nombre y descripción */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-blue-400 mb-2">
              Julián Mandaio
            </h3>

            <p className="text-gray-400 max-w-md">
              Desarrollador Full Stack y Mobile especializado en
              aplicaciones móviles, software de escritorio y
              desarrollo web moderno.
            </p>
          </div>

          {/* Redes */}
          <div className="flex gap-4 flex-wrap justify-center">
            <a
              href="https://github.com/TotiManuel"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-400 transition"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/julián-mandaio"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="mailto:julian.mandaio@outlook.com"
              className="px-4 py-2 border border-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-400 transition"
            >
              Email
            </a>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Parte inferior */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-sm text-center">
            © {currentYear} Julián Mandaio. Todos los derechos reservados.
          </p>

          <button
            onClick={scrollToTop}
            className="text-gray-400 hover:text-blue-400 transition"
          >
            ↑ Volver arriba
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;