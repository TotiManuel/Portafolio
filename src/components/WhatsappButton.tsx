import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const WhatsappButton: React.FC = () => {
  const phoneNumber = "5493535626434"; // Reemplazar por tu número
  const message =
    "Hola Julián, vi tu portafolio y me gustaría hablar sobre un proyecto.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      whileHover={{
        scale: 1.15,
      }}
      whileTap={{
        scale: 0.95,
      }}
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-6
        right-6
        z-50
        w-16
        h-16
        rounded-full
        bg-green-500
        hover:scale-110
        transition-transform
        duration-300
        shadow-2xl
        flex
        items-center
        justify-center
      "
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp size={34} color="white" />
    </motion.a>
  );
};

export default WhatsappButton;