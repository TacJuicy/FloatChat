"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/chat", label: "Chat" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/explorer", label: "Data Explorer" },
    { href: "/profiles", label: "Profiles" },
    { href: "/analytics", label: "Analytics" },
    { href: "/notifications", label: "Notifications" },
    { href: "/tutorial", label: "Tutorial" },
  ];

  return (
    <nav className="flex justify-between items-center px-6 py-3 shadow-sm bg-white backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      {/* Logo */}
      <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition">
        🌊 ARGO Explorer
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex gap-8 text-gray-700 font-medium">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`relative transition ${
              pathname === href
                ? "text-blue-600 font-semibold after:content-[''] after:absolute after:w-full after:h-[2px] after:bg-blue-600 after:bottom-[-4px] after:left-0"
                : "hover:text-blue-600"
            }`}
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Auth Buttons (Desktop) */}
      <div className="hidden md:flex gap-3">
        <Link href="/login">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition">
            Log in
          </button>
        </Link>
        <Link href="/signup">
          <button className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm">
            Sign up
          </button>
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-md flex flex-col items-center gap-6 py-6 md:hidden animate-slideDown">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsOpen(false)}
              className={`text-lg transition ${
                pathname === href ? "text-blue-600 font-semibold" : "hover:text-blue-600"
              }`}
            >
              {label}
            </Link>
          ))}

          <div className="flex flex-col gap-3 w-3/4">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition">
              Log in
            </button>
            <button className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm">
              Sign up
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
