import { supabase } from "../lib/supabaseClient";
import MainPage from "./mainpage/page";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <MainPage />
    </div>
  );
}
