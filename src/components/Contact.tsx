import React from "react";
import { motion } from "framer-motion";

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-4">
            Contacto
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ¿Tenés un proyecto, una idea o querés trabajar conmigo?
            Podés contactarme por cualquiera de estos medios.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Información */}
          <div className="space-y-6">

            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                📧 Email
              </h3>
              <p className="text-gray-400">
                julian.mandaio@outlook.com
              </p>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                💬 WhatsApp
              </h3>
              <p className="text-gray-400">
                +54 9 353 5626434
              </p>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                💻 GitHub
              </h3>
              <a
                href="https://github.com/TotiManuel"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300"
              >
                github.com/TotiManuel
              </a>
            </div>

            <div className="bg-gray-950 border border-gray-800 rounded-2xl p-6">
              <h3 className="text-xl font-semibold mb-2">
                🔗 LinkedIn
              </h3>
              <a
                href="https://linkedin.com/in/julián-mandaio"
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 hover:text-blue-300"
              >
                linkedin.com/in/julián-mandaio
              </a>
            </div>

          </div>

          {/* Formulario */}
          <form className="bg-gray-950 border border-gray-800 rounded-2xl p-8 space-y-6">

            <div>
              <label className="block mb-2 text-gray-300">
                Nombre
              </label>

              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Email
              </label>

              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300">
                Mensaje
              </label>

              <textarea
                rows={5}
                placeholder="Contame sobre tu proyecto..."
                className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg font-semibold transition"
            >
              Enviar mensaje
            </button>

          </form>

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;