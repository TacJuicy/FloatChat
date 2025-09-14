// app/profiles/page.tsx
"use client";

import Navbar from "@/components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const profileData = [
  { depth: 0, temp: 28 },
  { depth: 50, temp: 26 },
  { depth: 100, temp: 22 },
  { depth: 200, temp: 18 },
  { depth: 500, temp: 12 },
  { depth: 1000, temp: 6 },
  { depth: 2000, temp: 4 },
];

export default function ProfilesPage() {
  return (
    <>
    <Navbar />
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Float Profiles</h1>

      {/* Controls */}
      <div className="mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Search by Float ID..."
          className="border rounded-lg p-2 flex-1"
        />
        <select className="border rounded-lg p-2">
          <option>Temperature vs Depth</option>
          <option>Salinity vs Depth</option>
          <option>Density vs Depth</option>
        </select>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm">
          Load Profile
        </button>
      </div>

      {/* Graph */}
      <div className="bg-white border rounded-lg h-96 p-4 shadow">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={profileData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="depth" label={{ value: "Depth (m)", position: "insideBottom", offset: -5 }} />
            <YAxis label={{ value: "Temperature (°C)", angle: -90, position: "insideLeft" }} />
            <Tooltip />
            <Line type="monotone" dataKey="temp" stroke="#2563eb" strokeWidth={2} dot />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Metadata */}
      <div className="mt-6 bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Float Metadata</h2>
        <ul className="space-y-1 text-sm text-gray-700">
          <li><strong>ID:</strong> 5903586</li>
          <li><strong>Deployment Date:</strong> 2022-05-10</li>
          <li><strong>Region:</strong> Indian Ocean</li>
          <li><strong>Status:</strong> Active</li>
          <li><strong>Last Cycle:</strong> 125</li>
        </ul>
      </div>
    </div>
    </>
  );
}
