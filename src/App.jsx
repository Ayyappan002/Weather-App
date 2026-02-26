import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import Forecast from "./Forecast";
import { getWeatherByCity, getWeatherByCoords, getForecast } from "./weatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  // 🌍 Auto-detect location when app loads
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const { latitude, longitude } = pos.coords;

        const weatherRes = await getWeatherByCoords(latitude, longitude);
        const forecastRes = await getForecast(weatherRes.data.name);

        setWeather(weatherRes.data);
        setForecast(forecastRes.data.list);
      });
    }
  }, []);

  const handleSearch = async (city) => {
    const weatherRes = await getWeatherByCity(city);
    const forecastRes = await getForecast(city);

    setWeather(weatherRes.data);
    setForecast(forecastRes.data.list);
  };

  return (
    <div className="app-container">
      <motion.div
        className="weather-wrapper"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="title">Weather Assistant</h1>

        <SearchBar onSearch={handleSearch} />

        {weather && <WeatherCard data={weather} />}
        {forecast.length > 0 && <Forecast forecast={forecast} />}
      </motion.div>
    </div>
  );
}

export default App;