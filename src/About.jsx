import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 text-center">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold mb-6 neon-text"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-gray-400 max-w-2xl mx-auto"
      >
        I build high-quality modern web apps with smooth UI and animations.
      </motion.p>

    </section>
  );
}