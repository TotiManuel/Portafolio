import React from "react";
import { motion } from "framer-motion";

const Hero: React.FC = () => {
  const scrollToProjects = () => { 
    const section = document.getElementById("projects");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const scrollToContact = () => {
    const section = document.getElementById("contact");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-950 to-black text-white px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-blue-400 text-lg mb-4">
            👋 Hola, soy
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Julián Mandaio
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Desarrollador Full Stack y Mobile
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Desarrollo aplicaciones móviles, software de escritorio
            y sitios web modernos utilizando tecnologías como
            Flutter, React, Python y SQLite.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={scrollToProjects}
              className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-semibold transition"
            >
              Ver proyectos
            </button>

            <button
              onClick={scrollToContact}
              className="border border-gray-600 hover:border-blue-500 px-6 py-3 rounded-lg font-semibold transition"
            >
              Contactarme
            </button>
          </div>

          {/* Tecnologías */}
          <div className="flex flex-wrap gap-3 mt-10">
            <span className="bg-gray-800 px-4 py-2 rounded-lg">
              Flutter
            </span>

            <span className="bg-gray-800 px-4 py-2 rounded-lg">
              React
            </span>

            <span className="bg-gray-800 px-4 py-2 rounded-lg">
              Python
            </span>

            <span className="bg-gray-800 px-4 py-2 rounded-lg">
              SQLite
            </span>

            <span className="bg-gray-800 px-4 py-2 rounded-lg">
              TypeScript
            </span>
          </div>
        </motion.div>

        {/* Imagen */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-30 rounded-full"></div>

            <img
              src="/profile.JPG"
              alt="Julián Mandaio"
              className="relative w-72 h-72 md:w-96 md:h-96 object-cover rounded-full border-4 border-blue-500 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;