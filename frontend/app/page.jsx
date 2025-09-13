'use client'
import { useState, useEffect } from 'react';
import Link from "next/link";

const OceanImage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (e.clientX - centerX) / rect.width;
    const deltaY = (e.clientY - centerY) / rect.height;
    
    setMousePosition({ x: deltaX * 10, y: deltaY * 10 });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <div 
      className="relative w-80 h-80 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[400px] mx-auto mb-8 cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        className="w-full h-full rounded-3xl overflow-hidden shadow-2xl transition-transform duration-300 ease-out"
        style={{
          transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        <div className="w-full h-full bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 relative overflow-hidden">
          {/* Animated waves */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full opacity-30">
              <div className="wave wave1"></div>
              <div className="wave wave2"></div>
              <div className="wave wave3"></div>
            </div>
          </div>
          
          {/* Ocean floor gradient */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-900 via-blue-800 to-transparent"></div>
          
          {/* Floating particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-200 rounded-full opacity-60 animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 2}s`
                }}
              ></div>
            ))}
          </div>
          
          {/* ARGO float representation */}
          <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-3 h-8 bg-yellow-400 rounded-full shadow-lg animate-bounce"></div>
            <div className="w-1 h-16 bg-gray-300 mx-auto"></div>
            <div className="w-4 h-4 bg-orange-500 rounded-full mx-auto"></div>
          </div>
        </div>
        
        {/* Reflection effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/10 rounded-3xl"></div>
      </div>
    </div>
  );
};

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(0%); }
        }
        
        .wave {
          position: absolute;
          width: 200%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: wave 4s ease-in-out infinite;
        }
        
        .wave1 { animation-delay: 0s; }
        .wave2 { animation-delay: 1.3s; }
        .wave3 { animation-delay: 2.6s; }
      `}</style>
      
      {/* White background with subtle blue accents */}
      <div className="min-h-screen bg-white relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-20 h-20 bg-blue-300 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute top-32 right-20 w-16 h-16 bg-indigo-300 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-cyan-300 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-32 right-1/3 w-18 h-18 bg-blue-400 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <main className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen px-4 sm:px-6 lg:px-8 pt-8 lg:pt-4">
          {/* Left side - Text content and buttons */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left mb-8 lg:mb-0">
            {/* Main heading */}
            <div className="mb-6 sm:mb-8 max-w-lg">
              <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 mx-auto lg:mx-0 font-medium leading-relaxed">
                Explore, query, and visualize ARGO float data using AI-powered tools. 
                <span className="block mt-2 text-blue-600/80">Dive deep into ocean analytics.</span>
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full max-w-md sm:max-w-none">
              <Link
                href="/chat"
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl font-semibold text-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  💬 Chat with AI
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </Link>
              <Link
                href="/dashboard"
                className="group px-8 py-4 bg-gray-100 text-blue-800 rounded-2xl hover:bg-gray-200 hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gray-200 font-semibold text-lg"
              >
                <span className="flex items-center justify-center gap-2">
                  📊 Explore Dashboard
                  <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </span>
              </Link>
            </div>
          </div>
          
          {/* Right side - Ocean Image */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <OceanImage />
          </div>
        </main>
      </div>
    </>
  );
}