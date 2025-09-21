// app/dashboard/page.jsx
"use client";
import { useSession, signOut } from "next-auth/react";

export default function DashboardPage() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Cargando...</p>;

  return (
    <section className="h-[calc(100vh-7rem)] flex justify-center items-center">
      <div>
        <h1 className="text-white text-5xl">Dashboard</h1>
        <p className="text-white">Bienvenido, {session.user.name}</p>
        <p className="text-white">id: {session.user.id}</p>
        <button
          className="bg-white text-black px-4 py-2 rounded-md mt-4 cursor-pointer"
          onClick={() => signOut()}
        >
          Logout
        </button>
      </div>
    </section>
  );
}
