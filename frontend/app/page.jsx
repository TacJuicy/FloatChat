'use client'
import { useState, useEffect } from 'react';
import Link from "next/link";

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/background.jpg')" // <-- put ARGO float related image in /public folder
      }}
    >
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Navigation Bar */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-8 py-6 z-20">
        <div className="text-white font-bold text-xl">🌊 Argo Dashboard</div>
        <div className="flex space-x-8 text-white font-medium">
          <a href="/tutorial" className="hover:text-blue-300 transition">What We Do</a>
          <a href="/login" className="hover:text-blue-300 transition">Login</a>
          <a href="/signup" className="hover:text-blue-300 transition">Sign Up</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-6">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4">
          Argo Float Dashboard
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-200 max-w-2xl mb-8">
          An AI-powered solution to explore, query, and visualize global ocean data
        </p>
        
        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            href="/chat"
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg font-semibold text-lg transition transform hover:scale-105"
          >
            Chat with AI
          </Link>
          <Link
            href="/dashboard"
            className="px-8 py-4 bg-white/90 text-blue-800 rounded-lg shadow-lg font-semibold text-lg hover:bg-white transition transform hover:scale-105"
          >
            Explore Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
