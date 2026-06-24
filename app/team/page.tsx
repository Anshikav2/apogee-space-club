export default function TeamPage() {
  const team = [
    {
      name: "Student Coordinator",
      role: "Club Lead",
    },
    {
      name: "Technical Lead",
      role: "Rocketry Division",
    },
    {
      name: "Research Lead",
      role: "Astronomy Division",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">Core Command</h1>

      <div className="grid md:grid-cols-3 gap-8">
        {team.map((member, index) => (
          <div
            key={index}
            className="border border-cyan-500 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold">
              {member.name}
            </h2>

            <p className="mt-3 text-cyan-400">
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}