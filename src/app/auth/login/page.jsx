"use client";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { supabase } from "@/libs/supabaseClient";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const router = useRouter();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) {
        router.push("/dashboard");
      } else {
        setLoading(false);
      }
    };

    checkSession();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) router.push("/dashboard");
      }
    );

    return () => listener.subscription.unsubscribe();
  }, [router]);

  const onSubmit = handleSubmit(async (data) => {
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) setError(error.message);
  });

  if (loading) return <p className="text-white p-5">Cargando...</p>;

  return (
    <div className="h-[calc(100vh-7rem)] flex justify-center items-center">
      <form onSubmit={onSubmit} className="w-1/4">
        {error && (
          <p className="bg-red-600 text-white p-3 mb-3 rounded">{error}</p>
        )}

        <h1 className="text-4xl font-bold mb-4 text-slate-200">Login</h1>

        <label className="text-slate-500 mb-2 block">Email:</label>
        <input
          type="email"
          {...register("email", { required: "Email requerido" })}
          className="p-3 rounded block mb-2 bg-slate-900 text-slate-300 w-full"
        />
        {errors.email && (
          <span className="text-red-500 text-xs">{errors.email.message}</span>
        )}

        <label className="text-slate-500 mb-2 block">Contraseña:</label>
        <input
          type="password"
          {...register("password", { required: "Contraseña requerida" })}
          className="p-3 rounded block mb-2 bg-slate-900 text-slate-300 w-full"
        />
        {errors.password && (
          <span className="text-red-500 text-xs">
            {errors.password.message}
          </span>
        )}

        <button className="w-full bg-blue-500 hover:bg-blue-400 text-white p-3 rounded-lg mt-2">
          Iniciar sesión
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
