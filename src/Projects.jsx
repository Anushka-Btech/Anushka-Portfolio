import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio",
    desc: "Modern React portfolio",
    img: "https://via.placeholder.com/400",
    live: "#",
    code: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      
      <h2 className="text-4xl font-bold text-center mb-16 neon-text">
        My Work
      </h2>

      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <img src={p.img} className="w-full h-48 object-cover" />

            <div className="p-6">
              <h3 className="text-xl">{p.title}</h3>
              <p className="text-gray-400 mt-2">{p.desc}</p>

              <div className="mt-4 flex gap-3">
                <a href={p.live} target="_blank">
                     <button className="px-4 py-2 bg-blue-500 rounded">Live</button>
                </a>
                <a href={p.code} target="_blank">
                    <button className="px-4 py-2 border border-blue-500 rounded">Code</button>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}