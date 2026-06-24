import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/20 text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Club Info */}
          <div>
            <h2 className="text-3xl font-bold text-cyan-400 mb-4">
              APOGEE
            </h2>

            <p className="text-gray-400 leading-7">
              Official Space Club of Dr. B. R. Ambedkar National Institute
              of Technology, Jalandhar.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/events">Events</Link>
              <Link href="/team">Team</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Contact
            </h3>

            <div className="space-y-3 text-gray-400">
              <p>📍 NIT Jalandhar, Punjab</p>
              <p>✉️ apogee@nitj.ac.in</p>
              <p>📸 Instagram: @apogee_nitj</p>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500">
          © 2026 APOGEE Space Club | All Rights Reserved
        </div>

      </div>
    </footer>
  );
}