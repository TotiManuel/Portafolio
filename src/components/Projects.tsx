import React from "react";
import { motion } from "framer-motion";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string;
  demo?: string;
}

const projects: Project[] = [
  {
    title: "MotoVoy",
    description:
      "Aplicación para motociclistas o cadetes con seguimiento de kilómetros, Nivel del combustible, Punto Cardinal en direccion, Autonomia esperada, alarmas de velocidad, etc.",
    image: "/projects/motovoy.png",
    technologies: [
      "Flutter",
      "Dart",
      "SQLite",
      "GPS",
      "Android",
    ],
    github: "https://github.com/tuusuario/motovoy",
  },
  {
    title: "Sistema de Tienda/Kiosco",
    description:
      "Software de escritorio para gestión de ventas, clientes, proveedores, facturas y control de stock.",
    image: "/projects/kiosco.png",
    technologies: [
      "Python",
      "Tkinter",
      "SQLite",
    ],
    github: "https://github.com/tuusuario/kiosco",
  },
  {
    title: "Clínica Web",
    description:
      "Sistema web para Difusion, turnos y consultas.",
    image: "/projects/clinica.png",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    demo: "https://fusavim.vercel.app/",
  },
  {
    title: "Focus",
    description:
      "Aplicación orientada a mejorar la concentración y la productividad mediante sesiones de trabajo, estadísticas y bloqueos totales y parciales.",
    image: "/projects/focus.png",
    technologies: [
      "Flutter",
      "SQLite",
    ],
  },
  {
    title: "Mortal",
    description:
      "Sistema web para Tienda de ropa y accesorios.",
    image: "/projects/mortal.png",
    technologies: [
      "Flutter",
      "SQLite",
    ],
    demo: "https://tienda-xi-nine.vercel.app/",
  },
  {
    title: "CotiMed",
    description:
      "Plataforma web de gestión y cotización de equipamiento médico para clínicas y proveedores. Permite publicación de productos, contacto directo y comparación de equipos médicos a gran escala.",
    image: "/projects/cotimed.png",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Firebase"
    ],
    demo: "https://cotimed-demo.vercel.app/",
  },
];

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-gray-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-4">
            Mis Proyectos
          </h2>

          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Algunos de los proyectos en los que trabajé durante
            mi formación y desarrollo profesional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
            >
              {/* Imagen */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              {/* Contenido */}
              <div className="p-6">

                <h3 className="text-2xl font-bold mb-4 text-blue-400">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tecnologías */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-800 px-3 py-1 rounded-lg text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                  
                {/* Botones */}
                {/* 
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition"
                    >
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-blue-500 hover:bg-blue-500 px-5 py-2 rounded-lg transition"
                    >
                      Visitar
                    </a>
                  )}
                </div>
                */}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
 
export default Projects;
//public/
//└── projects/ 
//    ├── motovoy.png
//    ├── kiosco.png
//    ├── clinica.png
//    └── focus.png