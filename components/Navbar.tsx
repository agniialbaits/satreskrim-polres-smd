"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-black text-white flex justify-between items-center px-6 py-3 z-50">
      {/* Logo + Title */}
      <div className="flex items-center gap-3">
        <img src="/logo-bareskrim.png" alt="Logo" className="w-10 h-12" />
        <div>
          <h1 className="text-xl font-bold text-red-700 leading-tight">
            SAT RESKRIM
          </h1>
          <h2 className="text-xl font-semibold leading-tight">
            POLRES SUMEDANG
          </h2>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-red-700 rounded-full inline-flex relative z-50">
        <div className="flex gap-0">
          {/* Profil */}
          <div className="relative px-7 py-3 font-semibold text-xl">
            <button
              onClick={() => toggleDropdown("profil")}
              className="flex items-center gap-1 hover:text-amber-400"
            >
              Profil
              <ChevronDown
                className={`transition-transform duration-300 ${
                  activeDropdown === "profil" ? "rotate-180" : "rotate-0"
                }`}
                size={16}
              />
            </button>

            <div
              className={`absolute left-0 top-full w-48 rounded-md bg-white bg-opacity-90 text-black shadow-lg transition-all duration-300 origin-top
                ${
                  activeDropdown === "profil"
                    ? "opacity-100 scale-y-100"
                    : "opacity-0 scale-y-0 pointer-events-none"
                }`}
            >
              <a
                href="#vm"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Visi & Misi
              </a>
              <a
                href="#alr"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Arti Logo Reserse
              </a>
              <a
                href="#sotk"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                SOTK
              </a>
            </div>
          </div>

          {/* Pelayanan */}
          <div className="relative px-3 py-3 font-semibold text-xl">
            <button
              onClick={() => toggleDropdown("pelayanan")}
              className="flex items-center gap-1 hover:text-amber-400"
            >
              Pelayanan
              <ChevronDown
                className={`transition-transform duration-300 ${
                  activeDropdown === "pelayanan" ? "rotate-180" : "rotate-0"
                }`}
                size={16}
              />
            </button>

            <div
              className={`absolute left-0 top-full w-48 rounded-md bg-white bg-opacity-90 text-black shadow-lg transition-all duration-300 origin-top
                ${
                  activeDropdown === "pelayanan"
                    ? "opacity-100 scale-y-100"
                    : "opacity-0 scale-y-0 pointer-events-none"
                }`}
            >
              <a
                href="#PPP"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Pelayanan Perkara Pidana
              </a>
              <a
                href="#PSJ"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Pelayanan Sidik Jari
              </a>
              <a
                href="#PBAP"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Pembuatan BAP
              </a>
            </div>
          </div>


          {/* Dokumentasi Kegiatan */}
          <div className="relative px-5 py-3 font-semibold text-xl">
            <button
              onClick={() => toggleDropdown("dokumentasi")}
              className="flex items-center gap-1 hover:text-amber-400"
            >
              Dokumentasi Kegiatan
              <ChevronDown
                className={`transition-transform duration-300 ${
                  activeDropdown === "dokumentasi" ? "rotate-180" : "rotate-0"
                }`}
                size={16}
              />
            </button>

            <div
              className={`absolute left-0 top-full w-48 rounded-md bg-white bg-opacity-90 text-black shadow-lg transition-all duration-300 origin-top
                ${
                  activeDropdown === "dokumentasi"
                    ? "opacity-100 scale-y-100"
                    : "opacity-0 scale-y-0 pointer-events-none"
                }`}
            >
              <a
                href="#"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Press Release
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Karya Reserse
              </a>
              <a
                href="#"
                className="block px-4 py-2 text-red-700 hover:text-amber-500"
              >
                Pengungkapan Pelaku Kejahatan
              </a>
            </div>
          </div>
        </div>

        {/* Informasi */}
        <a
          href="#informasi"
          className="px-7 py-3 text-white hover:text-amber-400 font-semibold text-xl"
        >
          Informasi
        </a>
      </nav>
    </header>
  );
}
