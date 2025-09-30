import React from "react";

type Props = {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  rightHeader?: React.ReactNode;
  imageUrl?: string;
};

export default function AuthLayout({
  children,
  title,
  subtitle,
  rightHeader,
  imageUrl = "https://images.unsplash.com/photo-1508182311256-e3f7d50c2f4a?q=80&w=2069&auto=format&fit=crop",
}: Props) {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-10">
      <div className="relative w-full max-w-5xl bg-white rounded-[2rem] shadow-xl border overflow-hidden">
        {/* Panel izquierdo con imagen */}
        <div className="hidden md:block absolute inset-y-0 left-0 w-1/2">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `url('${imageUrl}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          {/* borde blanco interior curvo */}
          <div className="pointer-events-none absolute inset-3 rounded-[2rem] border border-white/80" />
          {/* Pequeño header sobre la imagen */}
          <div className="absolute top-5 left-7 text-white drop-shadow">
            <p className="text-sm font-medium tracking-wide">Selected Workouts</p>
          </div>
        </div>

        {/* Panel derecho: formulario */}
        <div className="ml-0 md:ml-[50%]">
          <div className="px-6 sm:px-10 py-10">
            <div className="flex items-center justify-between mb-8">
              <div className="font-extrabold text-xl">FIT<span className="text-red-600">LIFE</span></div>
              {rightHeader /* ej. link Sign up / Back */ }
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Hi Designer</h1>
            <p className="text-gray-600 mt-1">{subtitle ?? "Welcome to FitLife"}</p>

            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
