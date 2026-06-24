"use client";

import { useEffect, useState } from "react";

interface Registration {
  _id: string;
  name: string;
  email: string;
  phone: string;
  branch: string;
  year: string;
  event: string;
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await fetch("/api/registrations");
      const data = await res.json();

      if (data.success) {
        setRegistrations(data.registrations);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10 text-center">
        Admin Dashboard
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-cyan-500">
          <thead className="bg-cyan-500 text-black">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Branch</th>
              <th className="p-3">Year</th>
              <th className="p-3">Event</th>
            </tr>
          </thead>

          <tbody>
            {registrations.map((student) => (
              <tr
                key={student._id}
                className="border-b border-gray-700 text-center"
              >
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{student.phone}</td>
                <td className="p-3">{student.branch}</td>
                <td className="p-3">{student.year}</td>
                <td className="p-3">{student.event}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}