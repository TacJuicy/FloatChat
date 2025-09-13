"use client";

import Navbar from "@/components/Navbar";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
} from "recharts";

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const argoFloats = [
  { id: 1, lat: -15.5, lng: 65.2, status: "active", temp: 24.5, depth: 150 },
  { id: 2, lat: -8.3, lng: 72.8, status: "active", temp: 26.2, depth: 200 },
  { id: 3, lat: -12.1, lng: 58.4, status: "inactive", temp: 22.8, depth: 300 },
  { id: 4, lat: -20.2, lng: 57.5, status: "active", temp: 21.3, depth: 180 },
  { id: 5, lat: -5.8, lng: 95.3, status: "active", temp: 28.1, depth: 120 },
  { id: 6, lat: -18.9, lng: 78.2, status: "active", temp: 23.7, depth: 250 },
  { id: 7, lat: -25.4, lng: 70.1, status: "maintenance", temp: 19.8, depth: 350 },
  { id: 8, lat: -2.1, lng: 85.6, status: "active", temp: 29.3, depth: 90 },
];

const chartData = [
  { name: "Jan", temp: 24, salinity: 35, depth: 150 },
  { name: "Feb", temp: 26, salinity: 34.8, depth: 200 },
  { name: "Mar", temp: 23, salinity: 35.2, depth: 220 },
  { name: "Apr", temp: 27, salinity: 34.9, depth: 180 },
  { name: "May", temp: 25, salinity: 35.1, depth: 210 },
  { name: "Jun", temp: 28, salinity: 34.7, depth: 190 },
];

const getFloatColor = (status, string) => {
  switch (status) {
    case "active":
      return "green";
    case "inactive":
      return "red";
    case "maintenance":
      return "orange";
    default:
      return "gray";
  }
};

const MapView = () => (
  <div className="w-full bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden relative z-0">
    <div className="p-4 bg-blue-50 border-b border-gray-200">
      <h3 className="text-lg font-semibold text-blue-800 flex items-center gap-2">
        🗺️ Indian Ocean ARGO Float Network
        <span className="text-sm font-normal text-gray-600">
          ({argoFloats.length} floats)
        </span>
      </h3>
    </div>
    <div className="relative z-0">
      <MapContainer
        center={[-15, 70]}
        zoom={4}
        className="h-96 w-full relative z-0"
        scrollWheelZoom={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="© OpenStreetMap contributors"
        />
        {argoFloats.map((float) => (
          <Marker
            key={float.id}
            position={[float.lat, float.lng]}
            icon={L.divIcon({
              className: "w-4 h-4 rounded-full border border-white shadow-lg",
              html: `<div style="background-color:${getFloatColor(float.status)}; width: 12px; height: 12px; border-radius: 50%;"></div>`,
            })}
          >
            <Popup>
              <div className="text-sm">
                <h4 className="font-semibold">Float #{float.id}</h4>
                <p>
                  <strong>Status:</strong> {float.status}
                </p>
                <p>
                  <strong>Temp:</strong> {float.temp}°C
                </p>
                <p>
                  <strong>Depth:</strong> {float.depth} m
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  </div>
);

export default function DashboardPage() {
  return (
    <>
    <Navbar />
    <main className="px-4 sm:px-6 py-6 bg-gray-50 min-h-screen relative z-0">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Dashboard
          </h2>
          <p className="text-gray-600">
            Monitor and analyze ARGO float data across the Indian Ocean
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Active Floats", value: "6", color: "green", icon: "🟢" },
            { label: "Avg Temperature", value: "24.2°C", color: "blue", icon: "🌡️" },
            { label: "Data Points", value: "1,247", color: "purple", icon: "📈" },
            { label: "Last Update", value: "2h ago", color: "indigo", icon: "⏱️" },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p
                    className={`text-2xl font-bold text-${stat.color}-600 truncate`}
                  >
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-10 h-10 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}
                >
                  <span className={`text-${stat.color}-600`}>{stat.icon}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="mb-6 relative z-0">
          <MapView />
        </div>

        {/* Graphs - 4 cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Time Series */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              🌡️ Temperature Over Time
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="temp" stroke="#3b82f6" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Salinity Distribution */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              💧 Salinity Distribution
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="salinity" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Depth Distribution */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              📏 Depth Distribution
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="depth" fill="#9333ea" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Temperature vs Salinity */}
          <div className="bg-white p-6 border rounded-2xl shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              🌊 Temp vs Salinity
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="temp" name="Temperature" unit="°C" />
                <YAxis dataKey="salinity" name="Salinity" unit=" PSU" />
                <ZAxis range={[50, 200]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={chartData} fill="#f97316" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </main>
    </>
  );
}
