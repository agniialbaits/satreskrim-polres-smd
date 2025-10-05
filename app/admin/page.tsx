"use client";

import PressRelease from "../components-admin/pr";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [posts, setPosts] = useState<any[]>([]);
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [fotoUrl, setFotoUrl] = useState("");

  // cek login
  useEffect(() => {
    const loggedIn = localStorage.getItem("admin_logged_in");
    if (!loggedIn) {
      router.push("/admin/login");
    }
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    const { data } = await supabase
      .from("press_release")
      .select("*")
      .order("created_at", { ascending: false });
    setPosts(data || []);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from("press_release").insert([
      {
        judul,
        deskripsi,
        foto_url: fotoUrl,
      },
    ]);
    setJudul("");
    setDeskripsi("");
    setFotoUrl("");
    fetchPosts();
  };

  const handleDelete = async (id: number) => {
    await supabase.from("press_release").delete().eq("id", id);
    fetchPosts();
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <PressRelease/>
    </div>
  );
}
