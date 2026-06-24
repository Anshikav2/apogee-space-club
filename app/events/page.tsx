"use client";

import { useState } from "react";

export default function EventsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    branch: "",
    year: "",
    event: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Registration Successful 🚀");

        setFormData({
          name: "",
          email: "",
          phone: "",
          branch: "",
          year: "",
          event: "",
        });
      } else {
        alert("Registration Failed");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-5xl font-bold mb-10">
        Upcoming Events
      </h1>

      <div className="space-y-6 mb-12">
        <div className="border border-yellow-500 p-6 rounded-xl">
          <h2 className="text-2xl font-bold">
            Astronomy Night
          </h2>

          <p className="text-gray-400 mt-2">
            Stargazing and telescope observation session.
          </p>
        </div>

        <div className="border border-yellow-500 p-6 rounded-xl">
          <h2 className="text-2xl font-bold">
            Rocket Workshop
          </h2>

          <p className="text-gray-400 mt-2">
            Hands-on model rocket building workshop.
          </p>
        </div>
      </div>

      {/* Registration Form */}

      <div className="max-w-2xl mx-auto border border-cyan-500 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Register for an Event
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          />

          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          >
            <option value="">Select Branch</option>
            <option>CSE</option>
            <option>IT</option>
            <option>ECE</option>
            <option>EE</option>
            <option>ME</option>
            <option>ICE</option>
            <option>CHE</option>
            <option>CIVIL</option>
          </select>

          <select
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          >
            <option value="">Select Year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>

          <select
            name="event"
            value={formData.event}
            onChange={handleChange}
            required
            className="w-full p-3 rounded bg-gray-900 border border-gray-700"
          >
            <option value="">Select Event</option>
            <option>Astronomy Night</option>
            <option>Rocket Workshop</option>
          </select>

          <button
            type="submit"
            className="w-full bg-cyan-500 text-black font-bold py-3 rounded-xl hover:bg-cyan-400"
          >
            Register Now
          </button>

        </form>
      </div>
    </main>
  );
}