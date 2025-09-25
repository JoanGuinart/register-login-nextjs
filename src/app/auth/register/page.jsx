"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { supabase } from "@/libs/supabaseClient";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();
  const [error, setError] = useState(null);

  const onSubmit = handleSubmit(async (data) => {
    setError(null);

    try {
      // 1️⃣ Crear usuario en Supabase
      const { data: userData, error: signUpError } = await supabase.auth.signUp(
        {
          email: data.email,
          password: data.password,
        },
        {
          data: {
            username: data.username,
            phone: data.phone,
          },
        }
      );

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      // 2️⃣ Llamar al endpoint server-side para crear perfil en Prisma
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: userData.user.id,
          username: data.username,
          phone: data.phone,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        setError(errData.error || "Error creando perfil");
        return;
      }

      alert(
        "Usuario registrado correctamente, revisa tu email para confirmar."
      );
      router.push("/auth/login");
    } catch (err) {
      console.error(err);
      setError("Error al registrar usuario. Intenta de nuevo.");
    }
  });

  return (
    <div className="h-[calc(100vh-7rem)] flex justify-center items-center">
      <form onSubmit={onSubmit} className="w-1/4 flex flex-col gap-3">
        {error && <p className="bg-red-600 text-white p-3 rounded">{error}</p>}

        <h1 className="text-4xl font-bold mb-4 text-slate-200">Registro</h1>

        <label className="text-slate-500 block">Nombre de usuario:</label>
        <input
          type="text"
          {...register("username", { required: "Nombre de usuario requerido" })}
          className="p-3 rounded bg-slate-900 text-slate-300 w-full"
        />
        {errors.username && (
          <span className="text-red-500 text-xs">
            {errors.username.message}
          </span>
        )}

        <label className="text-slate-500 block">Teléfono:</label>
        <input
          type="tel"
          {...register("phone", { required: "Teléfono requerido" })}
          className="p-3 rounded bg-slate-900 text-slate-300 w-full"
        />
        {errors.phone && (
          <span className="text-red-500 text-xs">{errors.phone.message}</span>
        )}

        <label className="text-slate-500 block">Email:</label>
        <input
          type="email"
          {...register("email", { required: "Email requerido" })}
          className="p-3 rounded bg-slate-900 text-slate-300 w-full"
        />
        {errors.email && (
          <span className="text-red-500 text-xs">{errors.email.message}</span>
        )}

        <label className="text-slate-500 block">Contraseña:</label>
        <input
          type="password"
          {...register("password", { required: "Contraseña requerida" })}
          className="p-3 rounded bg-slate-900 text-slate-300 w-full"
        />
        {errors.password && (
          <span className="text-red-500 text-xs">
            {errors.password.message}
          </span>
        )}

        <button className="w-full bg-blue-500 hover:bg-blue-400 text-white p-3 rounded-lg mt-2">
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
