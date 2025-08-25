import React, { useState } from "react";
import { WiHumidity, WiBarometer } from "react-icons/wi";

export default function WeatherCard({ data }) {
  const [unit, setUnit] = useState("C");

  if (!data) return null;

  const { name, main, weather } = data;

  const tempC = main.temp - 273.15;
  const tempF = (tempC * 9) / 5 + 32;

  const toggleUnit = () => setUnit(unit === "C" ? "F" : "C");

  // Map weather to background
  const weatherType = weather[0].main.toLowerCase();
  let bgClass = "bg-gradient-to-br from-blue-200 to-blue-400";

  if (weatherType.includes("cloud")) bgClass = "bg-gray-400";
  if (weatherType.includes("rain")) bgClass = "bg-blue-700";
  if (weatherType.includes("snow")) bgClass = "bg-white";
  if (weatherType.includes("clear")) bgClass = "bg-yellow-300";

  return (
    <div
      className={`${bgClass} p-6 rounded-xl shadow-xl text-center w-80 transition-all duration-500`}
    >
      <h2 className="text-2xl font-bold mb-2">{name}</h2>
      <p className="text-lg capitalize mb-2">{weather[0].description}</p>
      <p className="text-4xl font-bold mb-2 cursor-pointer" onClick={toggleUnit}>
        {unit === "C" ? tempC.toFixed(1) : tempF.toFixed(1)}°{unit}
      </p>
      <div className="flex justify-around mt-4 text-lg">
        <div className="flex items-center gap-1">
          <WiHumidity /> {main.humidity}%
        </div>
        <div className="flex items-center gap-1">
          <WiBarometer /> {main.pressure} hPa
        </div>
      </div>
    </div>
  );
}

