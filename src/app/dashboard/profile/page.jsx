"use client";

import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Cargando...</p>;

  return (
    <section className="h-[calc(100vh-7rem)] flex justify-center items-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-white text-5xl bg-slate-600 rounded-md p-3">
          PROFILE
        </h1>
        <p className="text-white">Bienvenido, {session.user.name}</p>
        <p className="text-white">Id: {session.user.id}</p>
        <p className="text-white">Email: {session.user.email}</p>
      </div>
    </section>
  );
}
