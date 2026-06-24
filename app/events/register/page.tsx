"use client";

import { useState } from "react";

const events = [
  {
    title: "Launch of Brahmand Vol. 3",
    date: "23 August 2026",
    description:
      "Official launch of APOGEE's annual astronomy and aerospace magazine featuring articles, research and student contributions.",
  },
  {
    title: "Stargazing Night",
    date: "28 August 2026",
    description:
      "Join us for an exciting night under the stars with telescopes, constellations and deep sky observations.",
  },
  {
    title: "Space Technology Seminar",
    date: "10 September 2026",
    description:
      "An interactive seminar on recent advancements in space technology, ISRO missions and future opportunities.",
  },
];

export default function EventRegisterPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#020617] via-[#07152f] to-black text-white py-16 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-cyan-400">
            Upcoming Events
          </h1>

          <p className="text-gray-400 mt-4 text-lg">
            Explore exciting events organized by APOGEE Space Club.
          </p>
        </div>

        {/* Events Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">

          {events.map((event, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-cyan-500/20 rounded-3xl p-6 hover:scale-105 transition duration-300"
            >
              <h2 className="text-2xl font-bold text-cyan-300 mb-3">
                {event.title}
              </h2>

              <p className="text-cyan-500 font-semibold mb-3">
                📅 {event.date}
              </p>

              <p className="text-gray-400">
                {event.description}
              </p>
            </div>
          ))}

        </div>

        {/* Registration Form */}
        <div className="bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-3xl p-10">

          <h2 className="text-4xl font-bold text-center mb-10 text-cyan-400">
            Register for an Event
          </h2>

          {submitted && (
            <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 mb-8 text-green-300 text-center">
              Registration Submitted Successfully 🚀
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2">Full Name</label>
              <input
                type="text"
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              />
            </div>

            <div>
              <label className="block mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              />
            </div>

            <div>
              <label className="block mb-2">Phone Number</label>
              <input
                type="tel"
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              />
            </div>

            <div>
              <label className="block mb-2">Select Event</label>

              <select
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              >
                <option value="">Choose Event</option>
                <option>Launch of Brahmand Vol. 3</option>
                <option>Stargazing Night</option>
                <option>Space Technology Seminar</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">Year</label>

              <select
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              >
                <option value="">Select Year</option>
                <option>1st Year</option>
                <option>2nd Year</option>
                <option>3rd Year</option>
                <option>4th Year</option>
                
              </select>
            </div>

            <div>
              <label className="block mb-2">Branch</label>

              <select
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              >
                <option value="">Select Branch</option>
                <option>CSE</option>
                <option>IT</option>
                <option>ECE</option>
                <option>ICE</option>
                <option>EE</option>
                <option>ME</option>
                <option>CHE</option>
                <option>CIVIL</option>
                <option>BT</option>
                <option>TT</option>
                <option>IPE</option>
              </select>
            </div>

            <div>
              <label className="block mb-2">Interested Division</label>

              <select
                required
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              >
                <option value="">Select Division</option>
                <option>Singularity</option>
                <option>Stellar Shot</option>
                <option>Star Tech</option>
                <option>Social Stellar</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2">
                Why do you want to participate?
              </label>

              <textarea
                rows={5}
                className="w-full p-3 rounded-xl bg-black/40 border border-gray-700"
              ></textarea>
            </div>

            <div className="md:col-span-2 text-center mt-4">

              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-400 px-10 py-4 rounded-xl text-black font-bold shadow-[0_0_30px_rgba(6,182,212,0.5)] transition"
              >
                Register Now 🚀
              </button>

            </div>

          </form>
        </div>
      </div>
    </main>
  );
}