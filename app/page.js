"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import WeatherCard from "../components/WeatherCard";

export default function Home() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

  const fetchWeather = async (query) => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(query);
      setWeatherData(res.data);
    } catch (err) {
      setError("City not found");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // 🌍 Detect current location
 // 🌍 Detect current location
useEffect(() => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeather(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`
        );
      },
      () => {
        setError("Location access denied. Please search manually.");
      }
    );
  }
}, []); // <-- Ye dependency array empty fix karo


  // 🔍 Search city manually
  const handleSearch = () => {
    fetchWeather(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-4">
      <h1 className="text-4xl font-bold mb-6">Weather Dashboard</h1>
      <div className="flex mb-6">
        <input
          type="text"
          placeholder="Enter city"
          className="p-2 rounded-l-lg border border-gray-300 focus:outline-none"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white p-2 rounded-r-lg hover:bg-blue-600"
          onClick={handleSearch}
        >
          {loading ? "Loading..." : "Search"}
        </button>
      </div>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {weatherData && <WeatherCard data={weatherData} />}
    </div>
  );
}



