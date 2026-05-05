export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind"];

  return (
    <section className="py-24 text-center">
      <h2 className="text-4xl font-bold neon-text mb-10">Skills</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="px-6 py-3 glass rounded-full hover:scale-110 transition"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}