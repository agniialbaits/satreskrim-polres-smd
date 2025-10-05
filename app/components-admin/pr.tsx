// components/PressRelease.tsx
"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

type PressReleaseType = {
  id: number;
  judul: string;
  tanggal: string;
  foto_url: string | null;
};

export default function PressRelease() {
  const [pressReleases, setPressReleases] = useState<PressReleaseType[]>([]);
  const [judul, setJudul] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [foto, setFoto] = useState<File | null>(null);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("press_release")
        .select("*")
        .order("id", { ascending: false });

      if (error) console.error(error);
      else setPressReleases(data || []);
    };
    fetchData();
  }, []);

  // Tambah data
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul || !tanggal) return;

    let fotoUrl = null;
    if (foto) {
      const fileName = `${Date.now()}-${foto.name}`;
      const { data, error } = await supabase.storage
        .from("press-release")
        .upload(fileName, foto);

      if (error) {
        console.error(error);
      } else {
        const { data: publicUrl } = supabase.storage
          .from("press-release")
          .getPublicUrl(fileName);
        fotoUrl = publicUrl.publicUrl;
      }
    }

    const { data, error } = await supabase
      .from("press_release")
      .insert([{ judul, tanggal, foto_url: fotoUrl }])
      .select();

    if (error) {
      console.error(error);
    } else {
      setPressReleases([...(data || []), ...pressReleases]);
      setJudul("");
      setTanggal("");
      setFoto(null);
    }
  };

  return (
    <div className="p-6">
      {/* Form Tambah */}
      <h2 className="text-2xl font-bold mb-4">Tambah Press Release</h2>
      <form onSubmit={handleAdd} className="space-y-4 mb-8">
        <div>
          <label className="block text-sm font-medium">Judul</label>
          <input
            type="text"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1"
            placeholder="Masukkan judul press release"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Tanggal</label>
          <input
            type="date"
            value={tanggal}
            onChange={(e) => setTanggal(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mt-1"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Foto</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFoto(e.target.files?.[0] || null)}
            className="w-full border rounded-lg px-3 py-2 mt-1"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Tambah
        </button>
      </form>

      {/* Daftar */}
      <h2 className="text-2xl font-bold mb-4">Daftar Press Release</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Judul</th>
            <th className="border px-4 py-2">Tanggal</th>
            <th className="border px-4 py-2">Foto</th>
          </tr>
        </thead>
        <tbody>
          {pressReleases.map((item) => (
            <tr key={item.id}>
              <td className="border px-4 py-2">{item.id}</td>
              <td className="border px-4 py-2">{item.judul}</td>
              <td className="border px-4 py-2">{item.tanggal}</td>
              <td className="border px-4 py-2">
                {item.foto_url && (
                  <img
                    src={item.foto_url}
                    alt={item.judul}
                    className="w-20 h-20 object-cover rounded"
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
