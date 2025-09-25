"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/libs/supabaseClient";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Obtener sesión inicial
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) setUser(session.user);
    });

    // Escuchar cambios de sesión
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  return (
    <nav className="flex justify-between items-center bg-gray-950 text-white px-5 py-3">
      <Link href="/" className="text-xl font-bold">
        SupabaseAuth
      </Link>

      <ul className="flex gap-x-4 items-center">
        {!user ? (
          <>
            <li>
              <Link href="/auth/login">Login</Link>
            </li>
            <li>
              <Link href="/auth/register">Register</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <button onClick={handleLogout}>Logout</button>
            </li>
            <Link
              href="/dashboard/profile"
              className="w-10 h-10 rounded-full bg-slate-100 flex justify-center items-center"
            >
              <p className="uppercase text-gray-900 font-bold">
                {user.email.charAt(0)}{" "}
                {/* puedes cambiar a user.user_metadata.name si agregas nombre */}
              </p>
            </Link>
          </>
        )}
      </ul>
    </nav>
  );
}
