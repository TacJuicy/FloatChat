// app/analytics/page.tsx
"use client";
import Navbar from "@/components/Navbar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

const timeSeriesData = [
  { month: "Jan", temp: 27 },
  { month: "Feb", temp: 26 },
  { month: "Mar", temp: 28 },
  { month: "Apr", temp: 29 },
  { month: "May", temp: 30 },
  { month: "Jun", temp: 29 },
];

const heatmapData = [
  { region: "Indian Ocean", salinity: 35 },
  { region: "Pacific Ocean", salinity: 34.5 },
  { region: "Atlantic Ocean", salinity: 36 },
  { region: "Southern Ocean", salinity: 33.8 },
];

export default function AnalyticsPage() {
  return (
    <>
    <Navbar />
    <div className="p-6 ">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Analytics Dashboard
      </h1>

      {/* Filters */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <select className="border rounded-lg p-2">
          <option>Select Region</option>
          <option>Indian Ocean</option>
          <option>Pacific Ocean</option>
          <option>Atlantic Ocean</option>
        </select>
        <select className="border rounded-lg p-2">
          <option>Variable</option>
          <option>Temperature</option>
          <option>Salinity</option>
          <option>Pressure</option>
        </select>
        <input type="date" className="border rounded-lg p-2" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time Series */}
        <div className="bg-white border rounded-lg p-4 shadow flex flex-col">
          <h2 className="text-lg font-semibold mb-2">Temperature Trends</h2>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeSeriesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="temp"
                  stroke="#dc2626"
                  strokeWidth={2}
                  dot
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Heatmap-like Bar Chart */}
        <div className="bg-white border rounded-lg p-4 shadow flex flex-col">
          <h2 className="text-lg font-semibold mb-2">Salinity by Region</h2>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={heatmapData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="salinity" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Comparison Insights */}
      <div className="mt-6 bg-white shadow rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Comparison Insights</h2>
        <p className="text-lg text-gray-700">
          Example: Average salinity in the Indian Ocean (2023) is{" "}
          <span className="font-medium text-blue-600">35.1 PSU</span> compared to{" "}
          <span className="font-medium text-red-600">34.7 PSU</span> in 2022.
        </p>
      </div>
    </div>
    </>
  );
}
