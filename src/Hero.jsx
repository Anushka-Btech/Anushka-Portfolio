import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-4">
      
      <motion.h1
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold neon-text"
      >
        Hi, I'm <span className="text-blue-500">Anushka</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 text-gray-400 text-lg"
      >
        I build modern web experiences 🚀
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8 space-x-4"
      >
        <button className="px-6 py-3 bg-blue-500 rounded-lg hover:scale-105 transition">
          View Projects
        </button>
        <button className="px-6 py-3 border border-blue-500 rounded-lg hover:bg-blue-500 transition">
          Contact Me
        </button>
      </motion.div>

    </section>
  );
}