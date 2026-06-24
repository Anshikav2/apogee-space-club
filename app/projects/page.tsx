export default function ProjectsPage() {
  const projects = [
    {
      title: "Model Rocketry",
      desc: "Design and development of high-performance model rockets.",
    },
    {
      title: "CubeSat Development",
      desc: "Research and prototyping of student satellite systems.",
    },
    {
      title: "Astronomy Research",
      desc: "Observational astronomy and astrophysics-based projects.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">Our Projects</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-cyan-500 p-6 rounded-xl"
          >
            <h2 className="text-2xl font-semibold mb-4">
              {project.title}
            </h2>

            <p className="text-gray-400">{project.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}