"use client";
import React from "react";
import { motion } from "framer-motion";
import SolarSystemHero from "@/components/SolarSystemHero";

function Stars() {
  const stars = [
    [5, 8, 0.8], [12, 20, 0.6], [25, 5, 0.9], [40, 12, 0.5], [60, 7, 0.7], [75, 25, 0.8], [85, 10, 0.6],
    [10, 75, 0.7], [30, 60, 0.5], [50, 80, 0.9], [70, 65, 0.6], [90, 75, 0.8], [20, 40, 0.7], [45, 30, 0.6],
  ];

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(3,7,18,0.6),_transparent)]" />
      {stars.map((s, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, s[2], 0.2], y: [0, -6, 0] }}
          transition={{ duration: 4 + (i % 3), repeat: Infinity, delay: i * 0.15 }}
          style={{ left: `${s[0]}%`, top: `${s[1]}%` }}
          className="pointer-events-none absolute block w-[2px] h-[2px] rounded-full bg-white/90 shadow-[0_0_8px_rgba(56,189,248,0.9)]"
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main 
    className=" relative min-h-screen bg-gradient-to-b from-[#020617] via-[#07152f] to-black text-white overflow-hidden">
     <Stars />
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center py-32 px-6 overflow-hidden">
        <div className="my-16">
  <SolarSystemHero />
</div>

        {/* Background Glow Effects */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/20 blur-[150px] rounded-full"></div>

        <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-purple-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-blue-500/20 blur-[120px] rounded-full"></div>

        <div className="relative z-10">

          <motion.h1
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.9 }}
            whileHover={{ scale: 1.02 }}
            className="text-7xl md:text-9xl font-extrabold mb-6 bg-gradient-to-r from-cyan-300 via-white to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.9)]"
          >
            APOGEE
          </motion.h1>

          <motion.h2
            initial={{ y: -6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="text-2xl md:text-3xl text-cyan-400 mb-8"
          >
            Official Space Club of NIT Jalandhar
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-3xl mx-auto text-gray-300 text-xl leading-9"
          >
            Welcome to APOGEE, the official Space Club of Dr. B. R. Ambedkar
            National Institute of Technology Jalandhar. We aim to explore the
            frontiers of space technology, astronomy, and aerospace engineering.
          </motion.p>

          <div className="mt-12 flex justify-center gap-6 flex-wrap">

            <motion.button
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-cyan-500 px-8 py-4 rounded-xl text-black font-semibold hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.6)]"
            >
              Explore Projects
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500/20 transition-all duration-300"
            >
              Join APOGEE
            </motion.button>

          </div>

        </div>

      </section>

      {/* Who We Are */}
      <section className="py-20 px-8 max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-8 text-center">
          Who We Are
        </h2>

        <p className="text-gray-300 text-lg leading-10 text-center">
          APOGEE (Aerospace and Planetary Operations, Galactic Exploration &
          Engineering) is the premier student-led space organization at Dr.
          B. R. Ambedkar National Institute of Technology, Jalandhar.
        </p>

      </section>

      {/* Our Divisions */}
      <section className="py-20 px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Our Divisions
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_60px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Singularity
            </h3>
            <p className="text-gray-400">
              Research and innovation division focusing on advanced aerospace concepts.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_60px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Stellar Shot
            </h3>
            <p className="text-gray-400">
              Dedicated to rocketry, propulsion systems and launch vehicles.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_60px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Star Tech
            </h3>
            <p className="text-gray-400">
              Works on avionics, embedded systems and satellite technologies.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_60px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold mb-4 text-cyan-400">
              Social Stellar
            </h3>
            <p className="text-gray-400">
              Handles outreach, media, design and public engagement.
            </p>
          </motion.div>

        </div>

      </section>

      {/* Featured Projects */}
      <section className="py-20 px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/10 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_50px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold text-cyan-400">
              Model Rocketry
            </h3>
            <p className="text-gray-400 mt-4">
              Design and launch of student-built rockets.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/10 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_50px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold text-cyan-400">
              CubeSat Initiative
            </h3>
            <p className="text-gray-400 mt-4">
              Research and development of nanosatellite technologies.
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.04 }} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="bg-white/6 backdrop-blur-xl border border-cyan-400/10 rounded-3xl p-6 shadow-sm hover:shadow-[0_0_50px_rgba(34,211,238,0.12)] transition-all duration-500">
            <h3 className="text-2xl font-bold text-cyan-400">
              Astronomy Research
            </h3>
            <p className="text-gray-400 mt-4">
              Deep sky observation and astrophysics studies.
            </p>
          </motion.div>

        </div>

      </section>

      {/* Join CTA */}
      <section className="text-center py-24 px-6">

        <motion.h2 initial={{ y: 6, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-5xl font-bold mb-6">
          Ready to Explore the Cosmos?
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.15, duration: 0.6 }} className="text-gray-400 mb-10 max-w-2xl mx-auto">
          Join APOGEE and become a part of India's next generation of space innovators.
        </motion.p>

        <motion.button whileHover={{ scale: 1.03 }} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-cyan-500 px-8 py-4 rounded-xl text-black font-bold hover:bg-cyan-400 transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.6)]">
          Join Us
        </motion.button>

      </section>

    </main>
  );
}