import React from "react";
import { motion } from "framer-motion";

const AboutMe: React.FC = () => {
  return (
    <motion.section
      id="about"
      className="min-h-screen flex items-center bg-black text-white px-6 py-20"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Imagen */}
        <div className="flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-blue-500 shadow-2xl">
            <img
              src="/profile.JPG"
              alt="Foto de perfil"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Información */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-blue-400">
            Sobre mí
          </h2>

          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Soy un desarrollador apasionado por crear soluciones tecnológicas
            útiles y escalables. Me especializo en aplicaciones móviles,
            software de escritorio y desarrollo web moderno.
          </p>

          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Actualmente trabajo en proyectos como aplicaciones para
            motociclistas, sistemas de gestión comercial y plataformas web
            enfocadas en resolver problemas reales.
          </p>

          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Actualmente me encuentro cursando el primer año de la carrera de
            enfermería, lo cual me aporta una perspectiva diferente y un enfoque
            más humano a la hora de desarrollar soluciones tecnológicas.
          </p>

          <p className="text-lg text-gray-300 mb-10 leading-relaxed">
            Mi objetivo es seguir creciendo como desarrollador Full Stack y
            participar en proyectos de gran impacto tecnológico.
          </p>

          {/* Tecnologías */}
          <div className="flex flex-wrap gap-4">
            {[
              "Flutter",
              "Dart",
              "Python",
              "React",
              "TypeScript",
              "SQLite",
              "Firebase",
              "Git",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-blue-600 px-4 py-2 rounded-lg"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutMe;