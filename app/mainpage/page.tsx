"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import KS from "../../components/ks";
import PBAP from "../../components/pbap";
import PSJ from "../../components/psj";
import PPP from "../../components/ppp";
import SOTK from "../../components/sotk";
import ALR from "../../components/alr";
import VM from "../../components/vm";
import Hero from "../../components/hero";
import Image from "next/image";


interface PressRelease {
  id: number;
  judul: string;
  deskripsi: string;
  foto_url: string;
  created_at: string;
}

export default function MainPage() {
  const [pressReleases, setPressReleases] = useState<PressRelease[]>([]);

  // Fetch data dari Supabase
  useEffect(() => {
    const fetchPressReleases = async () => {
      const { data, error } = await supabase
        .from("press_release")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching data:", error.message);
      } else {
        setPressReleases(data as PressRelease[]);
      }
    };

    fetchPressReleases();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <Hero />

      {/* Profil Section */}
      <VM />
      <ALR />
      <SOTK />

      {/* Pelayanan Section */}
      <PPP />
      <PSJ />
      <PBAP />

      {/* Press Release Section */}
      <section
        id="press-release"
        className="py-20 bg-gradient-to-b from-black to-red-700"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 text-center mb-12">
            Press Release
          </h2>

          {pressReleases.length === 0 ? (
            <p className="text-center text-lg">Belum ada data press release.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pressReleases.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#111] border border-gray-700 rounded-xl shadow-lg overflow-hidden"
                >
                  {item.foto_url && (
                    <Image
                      src={item.foto_url}
                      alt={item.judul}
                      width={400}
                      height={250}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2">{item.judul}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {item.deskripsi}
                    </p>
                    <p className="text-gray-500 text-xs mt-4">
                      {new Date(item.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
