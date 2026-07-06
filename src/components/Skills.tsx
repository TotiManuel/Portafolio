import React from "react";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Mobile Development",
    technologies: [
      "Flutter",
      "Dart",
      "Android",
      "GPS",
      "SQLite",
    ],
  },
  {
    category: "Frontend",
    technologies: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    technologies: [
      "Python",
      "SQLite",
    ],
  },
  {
    category: "Herramientas",
    technologies: [
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >

        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-4">
            Habilidades
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Estas son algunas de las tecnologías y herramientas
            con las que trabajo habitualmente.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((group) => (
            <div
              key={group.category}
              className="bg-gray-950 border border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-6 text-blue-400">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-gray-800 hover:bg-blue-600 transition px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </motion.div>
    </section>
  );
};

export default Skills;