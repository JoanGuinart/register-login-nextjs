"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/libs/supabaseClient";

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      // Obtener sesión actual
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/auth/login");
        return;
      }

      try {
        const res = await fetch(`/api/profile/${session.user.id}`);
        const data = await res.json();
        setProfile(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  if (loading) return <p className="text-white p-5">Cargando...</p>;
  if (!profile) return <p className="text-white p-5">Perfil no encontrado</p>;

  console.log(profile, 'perfil');
  return (
    <section className="h-[calc(100vh-7rem)] flex justify-center items-center">
      <div>
        <h1 className="text-white text-5xl mb-4">Dashboard</h1>
        <p className="text-white">Bienvenido, {profile.username}</p>
        <p className="text-white">Id: {profile.user_id}</p>
        <p className="text-white">Teléfono: {profile.phone}</p>
        <button
          className="bg-white text-black px-4 py-2 rounded-md mt-4 cursor-pointer"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </section>
  );
}
