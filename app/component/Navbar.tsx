import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/30 backdrop-blur-xl border-b border-cyan-500/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        {/* Logo */}
        <Link
          href="/"
          className="text-3xl font-extrabold text-cyan-400 hover:drop-shadow-[0_0_15px_#22d3ee] transition-all duration-300"
        >
          🚀 APOGEE
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-white font-medium">

          <Link
            href="/"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            About
          </Link>

          <Link
            href="/projects"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            Projects
          </Link>

          <Link
            href="/events"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            Events
          </Link>

          <Link
            href="/team"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            Team
          </Link>

          <Link
            href="/contact"
            className="hover:text-cyan-400 hover:drop-shadow-[0_0_10px_#22d3ee] transition-all duration-300"
          >
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}