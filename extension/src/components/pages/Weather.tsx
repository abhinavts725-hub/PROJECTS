"use client";

import { useState, useEffect } from "react";
import { Cloud, MapPin, Droplets, Wind } from "lucide-react";
import { CometCard } from "../ui/comet-card";

interface WeatherData {
  name: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: { description: string; icon: string; main: string }[];
  wind: { speed: number };
}

type Status = "loading" | "error" | "success";

export default function WeatherApp() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [errorMessage, setErrorMessage] = useState("");

  const fetchWeather = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=9ae54cdc5cfc74e9b9f8343cb1d85f94`
      );
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Weather error");

      setWeather(data);
      setStatus("success");
    } catch {
      setErrorMessage("Unable to fetch weather data");
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setErrorMessage("Geolocation is not supported by your browser");
      setStatus("error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchWeather(pos.coords.latitude, pos.coords.longitude);
        console.log(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        setErrorMessage(
          "Unable to retrieve your location. Please enable location access."
        );
        setStatus("error");
      }
    );
  }, []);

  if (status === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/30 border-t-white" />
          <p className="text-white text-lg font-medium">Fetching weather...</p>
        </div>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur p-8 rounded-2xl shadow-2xl text-center max-w-md">
          <Cloud className="mx-auto h-16 w-16 text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Weather Unavailable
          </h2>
          <p className="text-gray-600 mb-6">{errorMessage}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors shadow-lg"
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  const info = weather!.weather?.[0];
  const temp = Math.round(weather!.main.temp);
  const feelsLike = Math.round(weather!.main.feels_like);

  // Dynamic gradient based on weather
  const getGradient = () => {
    const main = info?.main.toLowerCase() || "";
    if (main.includes("clear"))
      return "from-yellow-400 via-orange-400 to-orange-500";
    if (main.includes("cloud")) return "from-gray-400 via-gray-500 to-gray-600";
    if (main.includes("rain") || main.includes("drizzle"))
      return "from-blue-500 via-blue-600 to-blue-700";
    if (main.includes("snow")) return "from-blue-200 via-blue-300 to-blue-400";
    if (main.includes("thunder"))
      return "from-purple-500 via-purple-600 to-purple-700";
    return "from-blue-400 via-blue-500 to-blue-600";
  };

  return (
    <main
      className={`min-h-screen bg-gradient-to-br ${getGradient()} flex items-center justify-center p-4`}
    >
      <CometCard>
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20 max-w-md w-full">
          {info && (
            <>
              {/* Location */}
              <div className="flex items-center justify-center gap-2 text-white mb-4">
                <MapPin className="h-5 w-5" />
                <h1 className="text-2xl font-bold">{weather!.name}</h1>
              </div>

              {/* Weather Icon */}
              <div className="flex justify-center">
                <img
                  src={`https://openweathermap.org/img/wn/${info.icon}@4x.png`}
                  alt={info.description}
                  className="h-32 w-32 drop-shadow-lg"
                />
              </div>

              {/* Temperature */}
              <div className="text-center mb-6">
                <p className="text-7xl font-bold text-white drop-shadow-lg">
                  {temp}°
                </p>
                <p className="text-xl text-white/90 capitalize mt-2">
                  {info.description}
                </p>
                <p className="text-sm text-white/70 mt-1">
                  Feels like {feelsLike}°
                </p>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <Droplets className="h-6 w-6 text-white/90" />
                  <div>
                    <p className="text-sm text-white/70">Humidity</p>
                    <p className="text-lg font-semibold text-white">
                      {weather!.main.humidity}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Wind className="h-6 w-6 text-white/90" />
                  <div>
                    <p className="text-sm text-white/70">Wind Speed</p>
                    <p className="text-lg font-semibold text-white">
                      {weather!.wind.speed} m/s
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </CometCard>
    </main>
  );
}
