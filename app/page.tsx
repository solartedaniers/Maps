"use client";

import React, { useState, useMemo } from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import dynamic from "next/dynamic";

// Carga dinámica del mapa (evita errores del lado del servidor en Next.js)
const MapComponent = dynamic(() => import("./components/MapComponent"), {
  ssr: false,
});

export default function RunningTracker() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [routePoints, setRoutePoints] = useState<[number, number][]>([]);

  // Determina si el modo oscuro está activo (manual o según sistema)
  const isDark = useMemo(() => {
    if (theme === "system") {
      if (typeof window !== "undefined") {
        return window.matchMedia("(prefers-color-scheme: dark)").matches;
      }
      return false;
    }
    return theme === "dark";
  }, [theme]);

  const handleMapClick = (latlng: { lat: number; lng: number }) => {
    setRoutePoints((prev) => [...prev, [latlng.lat, latlng.lng]]);
  };

  return (
    <section
      className={`min-h-screen flex justify-center items-center ${
        isDark ? "bg-gray-900" : "bg-amber-50"
      } transition-colors duration-300 p-4 sm:p-6 lg:p-10`}
    >
      <section className="w-full max-w-6xl">
        {/* Selector de tema */}
        <section className="flex justify-end gap-2 mb-6">
          {[
            { icon: <Sun size={20} />, value: "light" },
            { icon: <Moon size={20} />, value: "dark" },
            { icon: <Monitor size={20} />, value: "system" },
          ].map(({ icon, value }) => (
            <button
              key={value}
              onClick={() => setTheme(value as "light" | "dark" | "system")}
              className={`p-2 rounded-lg transition-colors ${
                theme === value
                  ? isDark
                    ? "bg-gray-700 text-blue-400"
                    : "bg-amber-200 text-amber-900"
                  : isDark
                  ? "bg-gray-800 text-gray-400"
                  : "bg-white text-gray-600"
              }`}
            >
              {icon}
            </button>
          ))}
        </section>

        {/* Contenedor principal */}
        <section
          className={`${
            isDark ? "bg-gray-800" : "bg-white"
          } rounded-3xl shadow-2xl overflow-hidden border-2 border-amber-500 shadow-gray-400 transition-colors duration-300`}
        >
          {/* Mapa y controles */}
          <section className="relative p-4 sm:p-6">
            <button
              className={`absolute top-4 sm:top-6 left-4 sm:left-6 ${
                isDark ? "bg-gray-700" : "bg-white"
              } p-3 rounded-full shadow-lg z-10`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className={isDark ? "text-white" : "text-gray-800"}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            {/* Mapa interactivo */}
            <section className="rounded-3xl overflow-hidden h-64 sm:h-80 md:h-96">
              <MapComponent
                onMapClick={handleMapClick}
                routePoints={routePoints}
                isDark={isDark}
              />
            </section>

            {/* Indicador de distancia */}
            <span className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-amber-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-2xl font-bold text-lg sm:text-xl shadow-lg">
              2.03 <span className="text-sm font-normal">Km</span>
            </span>
          </section>

          {/* Meta diaria */}
          <section className="px-4 sm:px-6 pb-4 sm:pb-6">
            <section className="bg-gray-900 rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 text-center sm:text-left">
              <span className="bg-gray-800 p-3 sm:p-4 rounded-2xl flex justify-center items-center">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <path
                    d="M8 24h6l3-6 4 12 4-12 3 6h6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="35" cy="30" rx="8" ry="4" fill="white" />
                  <path d="M27 30c0-2 3-4 8-4s8 2 8 4" strokeLinecap="round" />
                  <circle cx="12" cy="18" r="2" fill="white" />
                </svg>
              </span>

              <span className="flex-1">
                <h3 className="text-white font-semibold text-lg sm:text-xl mb-1 sm:mb-2">
                  Running
                </h3>
                <p className="text-gray-400 text-sm sm:text-base mb-2 sm:mb-3">
                  3000 meters per day
                </p>
                <span className="relative h-2 bg-gray-700 rounded-full overflow-hidden block">
                  <span
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                    style={{ width: "67%" }}
                  ></span>
                </span>
              </span>
            </section>
          </section>

          {/* Estadísticas del día */}
          <section className="px-4 sm:px-6 pb-6 sm:pb-8">
            <h2
              className={`text-xl sm:text-2xl font-bold mb-4 sm:mb-6 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              Today
            </h2>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: "Kilometer",
                  value: "2.03",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  ),
                },
                {
                  label: "Minutes",
                  value: "15",
                  icon: (
                    <>
                      <circle cx="12" cy="12" r="10" strokeWidth={2} />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6l4 2"
                      />
                    </>
                  ),
                },
                {
                  label: "Calories",
                  value: "75",
                  icon: (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                    />
                  ),
                },
              ].map(({ label, value, icon }) => (
                <span
                  key={label}
                  className={`${
                    isDark ? "bg-gray-700" : "bg-gray-50"
                  } rounded-2xl p-4 sm:p-5 text-center shadow-md transition-colors duration-300`}
                >
                  <span
                    className={`${
                      isDark ? "bg-gray-600" : "bg-white"
                    } w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      className={
                        label === "Calories"
                          ? isDark
                            ? "text-orange-400"
                            : "text-orange-500"
                          : isDark
                          ? "text-blue-400"
                          : "text-blue-500"
                      }
                    >
                      {icon}
                    </svg>
                  </span>
                  <p
                    className={`text-xl sm:text-2xl font-bold mb-1 ${
                      isDark ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {value}
                  </p>
                  <p
                    className={`text-sm ${
                      isDark ? "text-gray-400" : "text-gray-500"
                    }`}
                  >
                    {label}
                  </p>
                </span>
              ))}
            </section>
          </section>
        </section>
      </section>
    </section>
  );
}
