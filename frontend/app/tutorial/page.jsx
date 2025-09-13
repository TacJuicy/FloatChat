"use client";

import { useState, useRef } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

// ✅ Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function TutorialPage() {
  const [adopted, setAdopted] = useState(null);

  // ====== Virtual Float Simulator States ======
  const [position, setPosition] = useState([20, 0]); // Initial float position
  const [profile, setProfile] = useState([]);
  const [diving, setDiving] = useState(false);

  // Ref for simulator section
  const simulatorRef = useRef(null);

  // Generate one profile point based on depth
  function generateProfilePoint(depth) {
    return {
      depth,
      temperature: 25 - depth * 0.01 + Math.random() * 0.5, // decreases with depth
      salinity:
        35 +
        Math.sin(depth / 500) * 0.3 +
        Math.random() * 0.1, // small variation
    };
  }

  // Start dive cycle (with live updating graph)
  const startDive = () => {
    if (diving) return;
    setDiving(true);
    setProfile([]);

    let depth = 0;
    const diveInterval = setInterval(() => {
      if (depth <= 2000) {
        setProfile((prev) => [...prev, generateProfilePoint(depth)]);
        depth += 200; // go deeper
      } else {
        clearInterval(diveInterval);

        // Resurface
        let riseDepth = 2000;
        const riseInterval = setInterval(() => {
          if (riseDepth >= 0) {
            setProfile((prev) => [...prev, generateProfilePoint(riseDepth)]);
            riseDepth -= 200;
          } else {
            clearInterval(riseInterval);
            setDiving(false);
          }
        }, 500);
      }
    }, 500);
  };

  // Scroll to simulator
  const scrollToSimulator = () => {
    simulatorRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gradient-to-b from-sky-100 to-sky-200 text-gray-900">
      {/* ================= Hero Section ================= */}
      <section className="text-center py-16 px-6 bg-blue-600 text-white rounded-b-3xl shadow-lg">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore the World of Argo Floats 🌊
        </h1>
        <p className="max-w-2xl mx-auto mb-6">
          Learn how Argo floats work, try the simulator, and even adopt your own
          float to track across the oceans.
        </p>
        <div className="space-x-4">
          <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl shadow hover:bg-gray-100 transition cursor-pointer">
            Start Tutorial
          </button>
          <button
            onClick={scrollToSimulator}
            className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-xl shadow hover:bg-yellow-300 transition cursor-pointer"
          >
            Try Simulator
          </button>
        </div>
      </section>

      {/* ================= Tutorials Section ================= */}
      <section className="py-12 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          Tutorials 📘
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            "What is an Argo Float?",
            "How Does it Measure?",
            "How Does it Send Data?",
            "Why Does it Matter?",
          ].map((title, i) => (
            <motion.div
              key={i}
              className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-sm text-gray-600">
                {i === 0 &&
                  "Argo floats are robotic instruments that drift with ocean currents and measure temperature and salinity."}
                {i === 1 &&
                  "They dive down to 2000m, measuring temperature, salinity, oxygen, and more."}
                {i === 2 &&
                  "Floats surface and transmit data via satellites, then dive again."}
                {i === 3 &&
                  "They help us monitor climate change, marine life, and ocean health."}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= Virtual Float Simulator ================= */}
      <section
        ref={simulatorRef}
        className="py-12 px-6 max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-8">
          🌍 Virtual Float Simulator
        </h2>

        {/* Map Section */}
        <div className="h-80 mb-6 rounded-lg shadow-lg overflow-hidden relative z-0">
          <MapContainer
            center={position}
            zoom={2}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker
              position={position}
              draggable={true}
              eventHandlers={{
                dragend: (e) => {
                  const { lat, lng } = e.target.getLatLng();
                  setPosition([lat, lng]);
                },
              }}
            >
              <Popup>🌐 Drag me to move the float</Popup>
            </Marker>
          </MapContainer>
        </div>

        {/* Controls */}
        <div className="flex justify-center mb-6">
          <button
            onClick={startDive}
            disabled={diving}
            className={`px-6 py-3 rounded-lg font-semibold shadow-md transition ${
              diving
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-sky-500 hover:bg-sky-600 text-white"
            }`}
          >
            {diving ? "🌊 Diving in progress..." : "🚀 Start Dive Cycle"}
          </button>
        </div>

        {/* Dive Profile Chart */}
        {profile.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-4">
            <h2 className="text-xl font-semibold mb-4">
              📈 Dive Profile (Temp & Salinity)
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={profile}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="depth"
                  label={{
                    value: "Depth (m)",
                    position: "insideBottom",
                    dy: 10,
                  }}
                />
                <YAxis
                  yAxisId="left"
                  label={{
                    value: "Temperature (°C)",
                    angle: -90,
                    position: "insideLeft",
                  }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  label={{
                    value: "Salinity (PSU)",
                    angle: -90,
                    position: "insideRight",
                  }}
                />
                <Tooltip />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="temperature"
                  stroke="#1d4ed8"
                  dot={false}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="salinity"
                  stroke="#10b981"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </section>
    </div>
    </>
  );
}
